# Pixler asset generation

This is a controlled GitHub Actions integration for generating original pixel-art test assets through the official Pixler REST API.

## Required repository secret

Add PIXLER_API_KEY under **Settings → Secrets and variables → Actions**.

The Pixler token must have:
- **Generate** permission — create a sprite.
- **Read** permission — check quota and poll the job.

Keep the token only in GitHub Actions secrets. Never paste it into files, workflow inputs, commits, chat, or browser code.

## First test

The first request is requests/protagonist-style-a-test.json. Adding or modifying exactly one JSON request file under tools/pixler/requests/ in a commit to main starts the workflow.

The workflow checks quota, submits exactly one transparent Sprite request, polls the job, downloads the PNG, records metadata, and commits the test output. It does not request animation.

## Manual rerun

The workflow can also be started from **Actions → Pixler Asset Test → Run workflow**. It accepts one JSON path under tools/pixler/requests/.

Do not rerun a successful request to make another variation. Create a new request id and output filename for a deliberate new generation.

## Output

Generated test files go to:
- assets/characters/protagonist/tests/*.png
- matching *.meta.json files

Generated sprites are marked pending-user-review and productionApproved: false. They are not automatically integrated into the playable game.

## API reference
- https://pixler.dev/api-docs
- https://www.pixler.dev/terms
