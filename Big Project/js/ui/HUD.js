import HPBar from './HPBar.js';
import OverheatBar from './OverheatBar.js';
import SkillButtons from './SkillButtons.js';
import MobileController from './MobileController.js';
import PauseMenu from './PauseMenu.js';

/**
 * Top-level HUD coordinator managing progress overlays, action panels, and pause displays.
 */
export default class HUD {
    /**
     * @param {EventBus} eventBus 
     */
    constructor(eventBus) {
        this.eventBus = eventBus;

        // Subcomponents
        this.hpBar = new HPBar('hpBar');
        this.overheatBar = new OverheatBar('overheatBar');
        this.skillButtons = new SkillButtons();
        this.mobileController = new MobileController(eventBus);
        this.pauseMenu = new PauseMenu(eventBus, 'pauseOverlay');

        this.init();
    }

    init() {
        this.setupSkillButtons();
        this.setupEventListeners();
    }

    setupSkillButtons() {
        this.skillButtons.registerButton('skill_x', 'btnX');
        this.skillButtons.registerButton('skill_y', 'btnY');
        this.skillButtons.registerButton('skill_z', 'btnZ');
    }

    setupEventListeners() {
        // Update bars based on events
        this.eventBus.on('player:hp_changed', ({ current, max }) => {
            this.hpBar.setValue(current, max);
        });

        this.eventBus.on('player:overheat_changed', ({ current, max }) => {
            this.overheatBar.setValue(current, max);
        });

        this.eventBus.on('player:cooldown_active', ({ key, duration }) => {
            this.skillButtons.setCooldown(key, duration);
        });

        // Event indicating state changes
        this.eventBus.on('scene:changed', (sceneName) => {
            if (sceneName === 'gameplay') {
                this.show();
            } else {
                this.hide();
            }
        });
    }

    show() {
        const hudElement = document.getElementById('hud');
        if (hudElement) hudElement.style.display = 'flex';
        this.mobileController.show();
    }

    hide() {
        const hudElement = document.getElementById('hud');
        if (hudElement) hudElement.style.display = 'none';
        this.mobileController.hide();
        this.pauseMenu.hide();
    }

    /**
     * Update components (e.g. cooldown updates).
     * @param {number} deltaTime 
     */
    update(deltaTime) {
        this.skillButtons.update(deltaTime);
    }
}
