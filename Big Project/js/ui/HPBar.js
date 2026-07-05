/**
 * Manages HP progress bar DOM displays.
 */
export default class HPBar {
    /**
     * @param {string} containerId 
     */
    constructor(containerId = 'hpBar') {
        this.container = document.getElementById(containerId);
        this.fill = this.container ? this.container.querySelector('.bar-fill') : null;
        this.label = this.container ? this.container.querySelector('.bar-label') : null;
    }

    /**
     * Update the progress display.
     * @param {number} currentVal 
     * @param {number} maxVal 
     */
    setValue(currentVal, maxVal) {
        const percentage = Math.max(0, Math.min(100, (currentVal / maxVal) * 100));
        
        if (this.fill) {
            this.fill.style.width = `${percentage}%`;
        }

        if (this.label) {
            this.label.textContent = `HP: ${Math.ceil(currentVal)} / ${maxVal}`;
        }
    }
}
