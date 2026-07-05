/**
 * Controller linking input events from InputManager to Player character actions.
 */
export default class PlayerController {
    /**
     * @param {Player} player 
     * @param {InputManager} inputManager 
     */
    constructor(player, inputManager) {
        this.player = player;
        this.inputManager = inputManager;
        
        // Pass eventBus reference to player to enable HUD gauge update events
        if (inputManager && inputManager.eventBus) {
            this.player.eventBus = inputManager.eventBus;
        }
    }

    /**
     * Read inputs and map them to player model action hooks.
     * @param {number} deltaTime 
     */
    update(deltaTime) {
        // Guard check: prevent all inputs/actions during overheated states
        if (!this.player.canControl()) {
            return;
        }
        // Read raw or virtual input signals
        const leftActive = this.inputManager.isActionActive('move_left');
        const rightActive = this.inputManager.isActionActive('move_right');
        const jumpJustPressed = this.inputManager.isActionJustPressed('jump');
        const attackJustPressed = this.inputManager.isActionJustPressed('attack');
        const skillXPressed = this.inputManager.isActionJustPressed('skill_x');
        const skillYPressed = this.inputManager.isActionJustPressed('skill_y');
        const skillZPressed = this.inputManager.isActionJustPressed('skill_z');

        // Map inputs to player methods without implementing movement/combat logic
        if (leftActive) {
            this.player.move(-1);
        } else if (rightActive) {
            this.player.move(1);
        }

        if (jumpJustPressed) {
            this.player.jump();
        }

        if (attackJustPressed) {
            this.player.attack('normal');
        }

        if (skillXPressed) {
            this.player.attack('skill_x');
        }

        if (skillYPressed) {
            this.player.attack('skill_y');
        }

        if (skillZPressed) {
            this.player.attack('skill_z');
        }
    }
}
