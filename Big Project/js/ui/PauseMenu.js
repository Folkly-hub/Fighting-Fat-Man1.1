/**
 * Handles DOM display and action mapping for the pause overlay.
 */
export default class PauseMenu {
    /**
     * @param {EventBus} eventBus 
     * @param {string} overlayId 
     */
    constructor(eventBus, overlayId = 'pauseOverlay') {
        this.eventBus = eventBus;
        this.element = document.getElementById(overlayId);
        
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        const btnResume = document.getElementById('btnPauseResume');
        const btnQuit = document.getElementById('btnPauseQuit');
        const btnTrigger = document.getElementById('btnPauseTrigger');

        if (btnTrigger) {
            btnTrigger.addEventListener('click', () => {
                this.eventBus.emit('game:pause_toggle');
            });
        }

        if (btnResume) {
            btnResume.addEventListener('click', () => {
                this.eventBus.emit('game:pause_toggle');
            });
        }

        if (btnQuit) {
            btnQuit.addEventListener('click', () => {
                this.eventBus.emit('scene:change_request', 'main_menu');
            });
        }

        // Listeners for game-loop pauses
        this.eventBus.on('game:paused', () => this.show());
        this.eventBus.on('game:resumed', () => this.hide());
    }

    show() {
        if (this.element) {
            this.element.classList.add('active');
        }
    }

    hide() {
        if (this.element) {
            this.element.classList.remove('active');
        }
    }
}
