import IInput from '../../core/IInput.js';

/**
 * Handles action translation mapping specifically for Player actions.
 * @implements {IInput}
 */
export default class PlayerInput extends IInput {
    /**
     * @param {InputManager} inputManager 
     */
    constructor(inputManager) {
        super();
        this.inputManager = inputManager;
        this.actionMap = new Map();
    }

    /**
     * Map a raw input binding to a player action.
     * @param {string} rawInput 
     * @param {string} actionName 
     */
    mapAction(rawInput, actionName) {
        this.actionMap.set(rawInput, actionName);
    }

    /**
     * Query activation state.
     * @param {string} actionName 
     * @returns {boolean}
     */
    isActionActive(actionName) {
        return this.inputManager.isActionActive(actionName);
    }

    /**
     * Query frame trigger status.
     * @param {string} actionName 
     * @returns {boolean}
     */
    isActionJustPressed(actionName) {
        return this.inputManager.isActionJustPressed(actionName);
    }
}
