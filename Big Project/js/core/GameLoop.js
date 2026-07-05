/**
 * Simple, robust GameLoop using requestAnimationFrame supporting fixed time update loops.
 */
export default class GameLoop {
    /**
     * @param {number} targetFps 
     */
    constructor(targetFps = 60) {
        this.targetFps = targetFps;
        this.timestep = 1000 / targetFps;
        this.accumulatedTime = 0;
        this.lastTime = 0;
        this.isRunning = false;
        this.animationFrameId = null;

        // Callbacks
        this.onUpdate = () => {};
        this.onDraw = () => {};
    }

    /**
     * Start the loop.
     * @param {Function} updateCallback - Fixed physics/state update.
     * @param {Function} drawCallback - Rendering updates.
     */
    start(updateCallback, drawCallback) {
        if (this.isRunning) return;

        this.onUpdate = updateCallback;
        this.onDraw = drawCallback;
        this.isRunning = true;
        this.lastTime = performance.now();
        this.accumulatedTime = 0;

        const loop = (time) => {
            if (!this.isRunning) return;

            const delta = time - this.lastTime;
            this.lastTime = time;

            // Cap maximum delta time to prevent spiral of death during lag spikes
            const clampedDelta = Math.min(delta, 100);
            this.accumulatedTime += clampedDelta;

            while (this.accumulatedTime >= this.timestep) {
                this.onUpdate(this.timestep / 1000); // Pass delta time in seconds
                this.accumulatedTime -= this.timestep;
            }

            const interpolation = this.accumulatedTime / this.timestep;
            this.onDraw(interpolation);

            this.animationFrameId = requestAnimationFrame(loop);
        };

        this.animationFrameId = requestAnimationFrame(loop);
    }

    /**
     * Pause/Stop the loop execution.
     */
    stop() {
        this.isRunning = false;
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }
}
