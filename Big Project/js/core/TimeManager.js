/**
 * Coordinates game time updates, timescale (e.g. slow motion), pause states, and game delta calculations.
 */
export default class TimeManager {
    constructor() {
        this.timeScale = 1.0;
        this.isPaused = false;
        this.elapsedRealTime = 0;
        this.elapsedGameTime = 0;
    }

    /**
     * Update timers. Called every frame update.
     * @param {number} realDeltaSeconds 
     */
    update(realDeltaSeconds) {
        this.elapsedRealTime += realDeltaSeconds;
        
        if (!this.isPaused) {
            this.elapsedGameTime += realDeltaSeconds * this.timeScale;
        }
    }

    /**
     * Set slow motion factor or speed-up timescale.
     * @param {number} scale 
     */
    setTimeScale(scale) {
        this.timeScale = Math.max(0, scale);
    }

    /**
     * Pause gameplay clock.
     */
    pause() {
        this.isPaused = true;
    }

    /**
     * Resume gameplay clock.
     */
    resume() {
        this.isPaused = false;
    }

    /**
     * Toggle pause status.
     * @returns {boolean} New paused state.
     */
    togglePause() {
        this.isPaused = !this.isPaused;
        return this.isPaused;
    }

    /**
     * Calculate relative delta based on timescale and pauses.
     * @param {number} realDeltaSeconds 
     * @returns {number}
     */
    getGameDelta(realDeltaSeconds) {
        if (this.isPaused) return 0;
        return realDeltaSeconds * this.timeScale;
    }
}
