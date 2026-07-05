/**
 * Abstract interface for mapping hardware or virtual button inputs to specific game actions.
 * @interface
 */
export default class IInput {
    /**
     * Map a raw hardware input to an abstract game action.
     * @param {string} rawInput 
     * @param {string} actionName 
     */
    mapAction(rawInput, actionName) {
        throw new Error('mapAction must be implemented');
    }

    /**
     * Check if a specific game action is currently active.
     * @param {string} actionName 
     * @returns {boolean}
     */
    isActionActive(actionName) {
        throw new Error('isActionActive must be implemented');
    }

    /**
     * Check if a specific game action was triggered on this frame.
     * @param {string} actionName 
     * @returns {boolean}
     */
    isActionJustPressed(actionName) {
        throw new Error('isActionJustPressed must be implemented');
    }
}
