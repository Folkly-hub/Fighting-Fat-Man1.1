/**
 * Interface contract for Combo items.
 * @interface
 */
export default class ICombo {
    /**
     * Get combo name.
     * @returns {string}
     */
    getName() {
        throw new Error('getName must be implemented');
    }

    /**
     * Get target sequence inputs representing this combo.
     * @returns {Array<string>}
     */
    getSequence() {
        throw new Error('getSequence must be implemented');
    }

    /**
     * Trigger visual/game effects when this combo successfully executes.
     * @param {Object} executorCharacter 
     */
    execute(executorCharacter) {
        throw new Error('execute must be implemented');
    }
}
