function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function makeKey(label) {
  return makeElement("kbd", "control-key", label);
}

export function createPrototypeOverlay(stage) {
  const topLeft = makeElement("section", "hud-location");
  topLeft.append(
    makeElement("p", "hud-kicker", "AETHERMOOR  /  OPENING AREA"),
    makeElement("h1", "hud-title", "WHISPERING GLADE"),
    makeElement("p", "hud-subtitle", "MIRROR LAKE · WHISPERING WOODS")
  );

  const topRight = makeElement("div", "hud-build", "M1 · ASSET ANIMATION TEST");
  const bottom = makeElement("section", "hud-controls");
  bottom.setAttribute("aria-label", "Prototype controls");

  const hints = [
    ["A / D", "MOVE"],
    ["← / →", "MOVE"],
    ["SPACE", "JUMP"],
    ["SHIFT", "DASH TEST"],
    ["J", "ATTACK TEST"],
    ["F3", "DEBUG"]
  ];

  const hintRow = makeElement("div", "control-hints");
  for (const [key, action] of hints) {
    const hint = makeElement("span", "control-hint");
    hint.append(makeKey(key), makeElement("span", "control-action", action));
    hintRow.append(hint);
  }
  bottom.append(hintRow);

  const characterNote = makeElement(
    "p",
    "hud-character-note",
    "TEMPORARY HERO · TBBK / CC0 · NOT FINAL PROTAGONIST ART"
  );
  const debug = makeElement("div", "hud-debug");
  debug.hidden = true;
  debug.setAttribute("aria-live", "polite");

  stage.append(topLeft, topRight, characterNote, bottom, debug);

  function handleDebugToggle(event) {
    if (event.code === "F3") {
      event.preventDefault();
      debug.hidden = !debug.hidden;
    }
  }
  window.addEventListener("keydown", handleDebugToggle);

  return {
    debugElement: debug,
    destroy() {
      window.removeEventListener("keydown", handleDebugToggle);
      topLeft.remove();
      topRight.remove();
      characterNote.remove();
      bottom.remove();
      debug.remove();
    }
  };
}
