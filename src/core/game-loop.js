const FIXED_STEP = 1 / 60;
const MAX_FRAME_DELTA = 0.1;

/**
 * Small fixed-step loop for the M1 prototype.
 * Runtime timing is isolated from movement and rendering modules.
 */
export function createGameLoop({
  update,
  render,
  afterStep = () => {},
  requestFrame = (callback) => window.requestAnimationFrame(callback),
  cancelFrame = (id) => window.cancelAnimationFrame(id)
}) {
  let frameId = null;
  let previousTime = null;
  let accumulator = 0;
  let running = false;

  function frame(timestamp) {
    if (!running) return;

    if (previousTime === null) previousTime = timestamp;
    const frameDelta = Math.min(
      Math.max((timestamp - previousTime) / 1000, 0),
      MAX_FRAME_DELTA
    );
    previousTime = timestamp;
    accumulator += frameDelta;

    while (accumulator >= FIXED_STEP) {
      update(FIXED_STEP);
      afterStep();
      accumulator -= FIXED_STEP;
    }

    render(accumulator / FIXED_STEP, frameDelta);
    frameId = requestFrame(frame);
  }

  return {
    start() {
      if (running) return;
      running = true;
      previousTime = null;
      accumulator = 0;
      frameId = requestFrame(frame);
    },
    stop() {
      running = false;
      if (frameId !== null) cancelFrame(frameId);
      frameId = null;
      previousTime = null;
      accumulator = 0;
    },
    get running() {
      return running;
    }
  };
}
