/**
 * Manages Overheat progress bar DOM displays.
 */
export default class OverheatBar {
    /**
     * @param {string} containerId 
     */
    constructor(containerId = 'overheatBar') {
        this.container = document.getElementById(containerId);
        this.fill = this.container ? this.container.querySelector('.bar-fill') : null;
        this.label = this.container ? this.container.querySelector('.bar-label') : null;
    }

    /**
     * Update progress displays.
     * @param {number} currentVal 
     * @param {number} maxVal 
     */
    setValue(currentVal, maxVal) {
        const percentage = Math.max(0, Math.min(100, (currentVal / maxVal) * 100));
        
        if (this.fill) {
            this.fill.style.width = `${percentage}%`;
        }

        if (this.label) {
            this.label.textContent = `Overheat: ${currentVal.toFixed(1)}s / ${maxVal}s`;
        }
    }
}
