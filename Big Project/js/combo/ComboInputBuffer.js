/**
 * Holds timed input sequences, clearing buffer entries that exceed the frame input threshold window.
 */
export default class ComboInputBuffer {
    /**
     * @param {number} inputTimeoutLimit - Time in seconds before input inputs become stale.
     */
    constructor(inputTimeoutLimit = 0.5) {
        this.inputTimeoutLimit = inputTimeoutLimit;
        
        // Array of { input: string, timestamp: number }
        this.buffer = [];
    }

    /**
     * Store input with time indicator.
     * @param {string} input 
     */
    pushInput(input) {
        this.buffer.push({
            input,
            timestamp: performance.now() / 1000
        });
        
        this.cleanStaleInputs();
    }

    /**
     * Filter inputs to clean stale values.
     */
    cleanStaleInputs() {
        const now = performance.now() / 1000;
        this.buffer = this.buffer.filter(
            entry => (now - entry.timestamp) <= this.inputTimeoutLimit
        );
    }

    /**
     * Retrieve sequence array representing active buffers.
     * @returns {Array<string>}
     */
    getSequence() {
        this.cleanStaleInputs();
        return this.buffer.map(entry => entry.input);
    }

    /**
     * Purge all items.
     */
    clear() {
        this.buffer = [];
    }
}
