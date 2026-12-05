import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import path from "node:path";

const API_BASE = "https://api.pixler.dev/api/v1";
const token = process.env.PIXLER_API_KEY;
const requestPath = process.argv[2];

async function parseResponse(response) {
  const raw = await response.text();
  let body;
  try {
    body = raw ? JSON.parse(raw) : {};
  } catch {
    body = { message: raw.slice(0, 500) };
  }
  if (!response.ok) {
    const safeBody = JSON.stringify(body).replaceAll(token ?? "", "[REDACTED]");
    throw new Error("HTTP " + response.status + ": " + safeBody);
  }
  return body;
}

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(API_BASE + endpoint, {
    ...options,
    headers: {
      Authorization: "Bearer " + token,
      ...(options.headers ?? {})
    }
  });
  return parseResponse(response);
}

function safeRelativePath(value, label) {
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(label + " is required.");
  }
  const normalized = path.posix.normalize(value);
  if (normalized.startsWith("../") || normalized.startsWith("/") || normalized !== value) {
    throw new Error(label + " must be a normalized relative path.");
  }
  return normalized;
}

function parsePng(buffer) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (buffer.length < 24 || !buffer.subarray(0, 8).equals(signature)) {
    throw new Error("Pixler returned a file that is not a valid PNG.");
  }
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20)
  };
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  if (!token) {
    throw new Error("Missing PIXLER_API_KEY. Add it as a GitHub Actions repository secret.");
  }
  if (!requestPath) {
    throw new Error("Pass one request JSON path under tools/pixler/requests/.");
  }

  const normalizedRequestPath = safeRelativePath(requestPath, "Request path");
  if (!normalizedRequestPath.startsWith("tools/pixler/requests/") || !normalizedRequestPath.endsWith(".json")) {
    throw new Error("Request must be a JSON file inside tools/pixler/requests/.");
  }

  const request = JSON.parse(await readFile(normalizedRequestPath, "utf8"));
  if (!/^[a-z0-9-]+$/.test(request.id ?? "")) {
    throw new Error("Request id must use lowercase letters, numbers and hyphens.");
  }
  if (request.type !== "Sprite") {
    throw new Error('This workflow is currently restricted to "Sprite" jobs.');
  }
  if (typeof request.prompt !== "string" || request.prompt.length < 1 || request.prompt.length > 300) {
    throw new Error("Prompt must contain 1–300 characters.");
  }
  if (!Number.isInteger(request.width) || !Number.isInteger(request.height)
      || request.width < 16 || request.width > 1920
      || request.height < 16 || request.height > 1920
      || request.width !== request.height) {
    throw new Error("Sprite width and height must be equal integers from 16 to 1920.");
  }
  if (request.count !== 1) {
    throw new Error("This first test is limited to exactly one image to protect the free quota.");
  }

  const outputDir = safeRelativePath(request.outputDir, "Output directory");
  if (outputDir !== "assets/characters/protagonist/tests" && !outputDir.startsWith("assets/characters/protagonist/tests/")) {
    throw new Error("Test output must stay under assets/characters/protagonist/tests/.");
  }
  const outputFile = safeRelativePath(request.outputFile, "Output file");
  if (path.posix.dirname(outputFile) !== outputDir || !outputFile.endsWith(".png")) {
    throw new Error("Output file must be a PNG inside the configured output directory.");
  }
  const metaFile = outputFile.slice(0, -4) + ".meta.json";

  try {
    await access(outputFile);
    throw new Error("Output already exists at " + outputFile + "; refusing to spend another credit.");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  console.log("[Pixler] Checking quota before generation…");
  const quota = await apiRequest("/quota");
  console.log("[Pixler] Quota before: " + (quota.remaining ?? "unknown") + " / " + (quota.total ?? "unknown"));
  if (Number.isFinite(quota.remaining) && quota.remaining < 1) {
    throw new Error("No image credits remain. No generation request was submitted.");
  }

  const payload = {
    type: "Sprite",
    prompt: request.prompt,
    width: request.width,
    height: request.height,
    count: 1,
    transparent: true,
    ...(Number.isInteger(request.maxColors) ? { maxColors: request.maxColors } : {})
  };

  console.log("[Pixler] Queueing one sprite (" + payload.width + "x" + payload.height + "); expected cost: 1 credit.");
  const queued = await apiRequest("/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!queued.id) {
    throw new Error("Pixler returned no job id.");
  }

  console.log("[Pixler] Job queued: " + queued.id);
  let completedJob = null;
  for (let attempt = 1; attempt <= 240; attempt += 1) {
    await sleep(1000);
    const job = await apiRequest("/jobs/" + encodeURIComponent(queued.id));
    console.log("[Pixler] Poll " + attempt + "/240: " + (job.status ?? "unknown"));
    if (job.status === "Completed") {
      completedJob = job;
      break;
    }
    if (job.status === "Failed") {
      throw new Error("Generation failed: " + (job.error ?? "No reason returned."));
    }
  }

  if (!completedJob) {
    throw new Error("Timed out waiting for job " + queued.id + ". Check Pixler job history before retrying.");
  }

  const image = completedJob.images?.find((entry) => entry.index === 0) ?? completedJob.images?.[0];
  if (!image?.url) {
    throw new Error("Completed job returned no downloadable image URL.");
  }

  console.log("[Pixler] Downloading generated PNG…");
  const imageResponse = await fetch(image.url);
  if (!imageResponse.ok) {
    throw new Error("PNG download failed with HTTP " + imageResponse.status + ".");
  }
  const png = Buffer.from(await imageResponse.arrayBuffer());
  const actualSize = parsePng(png);

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputFile, png);

  const metadata = {
    assetId: request.id,
    reviewStatus: "pending-user-review",
    productionApproved: false,
    generator: "Pixler REST API",
    apiJobId: queued.id,
    sourceRequest: normalizedRequestPath,
    prompt: request.prompt,
    requestedSize: { width: request.width, height: request.height },
    actualSize,
    transparentBackgroundRequested: true,
    maxColors: request.maxColors ?? null,
    createdAt: completedJob.createdAt ?? null,
    completedAt: completedJob.completedAt ?? new Date().toISOString(),
    license: {
      summary: "Pixler Terms state users own generated images and may use them commercially without attribution.",
      termsUrl: "https://www.pixler.dev/terms",
      checkedAt: new Date().toISOString()
    },
    note: "Technical test asset only. Do not treat as approved protagonist artwork until reviewed by the project owner."
  };

  await writeFile(metaFile, JSON.stringify(metadata, null, 2) + "\n", "utf8");
  console.log("[Pixler] Saved " + outputFile + " (" + actualSize.width + "x" + actualSize.height + ", " + png.length + " bytes).");
  console.log("[Pixler] Metadata saved " + metaFile + ".");
  console.log("[Pixler] Job id: " + queued.id);
  console.log("[Pixler] Asset remains pending user approval.");

  try {
    const after = await apiRequest("/quota");
    console.log("[Pixler] Quota after: " + (after.remaining ?? "unknown") + " / " + (after.total ?? "unknown"));
  } catch (error) {
    console.warn("[Pixler] Could not read final quota: " + error.message);
  }
}

main().catch((error) => {
  console.error("[Pixler] " + error.message);
  process.exitCode = 1;
});
