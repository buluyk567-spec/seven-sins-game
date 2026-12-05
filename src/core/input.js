const PREVENT_DEFAULT_KEYS = new Set([
  "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"
]);

export function createInputManager(target = window) {
  const held = new Set();
  const pressed = new Set();

  function onKeyDown(event) {
    if (PREVENT_DEFAULT_KEYS.has(event.code)) event.preventDefault();
    if (!held.has(event.code) && !event.repeat) pressed.add(event.code);
    held.add(event.code);
  }

  function onKeyUp(event) {
    held.delete(event.code);
  }

  function clearHeldKeys() {
    held.clear();
    pressed.clear();
  }

  target.addEventListener("keydown", onKeyDown);
  target.addEventListener("keyup", onKeyUp);
  target.addEventListener("blur", clearHeldKeys);

  return {
    read() {
      return {
        left: held.has("ArrowLeft") || held.has("KeyA"),
        right: held.has("ArrowRight") || held.has("KeyD"),
        jumpPressed: pressed.has("Space") || pressed.has("ArrowUp") || pressed.has("KeyW"),
        dashPressed: pressed.has("ShiftLeft") || pressed.has("ShiftRight"),
        attackPressed: pressed.has("KeyJ")
      };
    },
    consumePressed() {
      pressed.clear();
    },
    destroy() {
      target.removeEventListener("keydown", onKeyDown);
      target.removeEventListener("keyup", onKeyUp);
      target.removeEventListener("blur", clearHeldKeys);
      clearHeldKeys();
    }
  };
}
