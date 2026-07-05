/**
 * Manages the layout container containing left (movement) and right (skills) virtual inputs.
 */
export default class MobileController {
    /**
     * @param {EventBus} eventBus 
     */
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.leftPanel = document.getElementById('leftController');
        this.rightPanel = document.getElementById('rightController');
    }

    /**
     * Show virtual inputs.
     */
    show() {
        if (this.leftPanel) this.leftPanel.style.display = 'flex';
        if (this.rightPanel) this.rightPanel.style.display = 'grid';
    }

    /**
     * Hide virtual inputs (e.g. during cutscenes or menu screens).
     */
    hide() {
        if (this.leftPanel) this.leftPanel.style.display = 'none';
        if (this.rightPanel) this.rightPanel.style.display = 'none';
    }
}
