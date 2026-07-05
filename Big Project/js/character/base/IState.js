/**
 * Abstract interface for character states in the State Machine pattern.
 * @interface
 */
export default class IState {
    /**
     * Called when the state is first activated.
     * @param {Object} owner 
     */
    enter(owner) {
        throw new Error('enter must be implemented');
    }

    /**
     * Called on each gameplay tick.
     * @param {Object} owner 
     * @param {number} deltaTime 
     */
    update(owner, deltaTime) {
        throw new Error('update must be implemented');
    }

    /**
     * Called when exiting the state for another.
     * @param {Object} owner 
     */
    exit(owner) {
        throw new Error('exit must be implemented');
    }
}
