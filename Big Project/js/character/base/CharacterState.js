/**
 * State Machine Manager that handles switching, executing, and tracking character states.
 */
export default class CharacterState {
    /**
     * @param {Object} owner - Character instance that owns this state machine.
     */
    constructor(owner) {
        this.owner = owner;
        this.states = new Map();
        this.currentState = null;
    }

    /**
     * Register character state mapping.
     * @param {string} key 
     * @param {IState} stateInstance 
     */
    registerState(key, stateInstance) {
        this.states.set(key, stateInstance);
    }

    /**
     * Transition owner to target state.
     * @param {string} key 
     */
    changeState(key) {
        if (!this.states.has(key)) {
            console.warn(`State "${key}" not registered in character state machine.`);
            return;
        }

        if (this.currentState) {
            this.currentState.exit(this.owner);
        }

        this.currentState = this.states.get(key);
        this.currentState.enter(this.owner);
    }

    /**
     * Execute standard frame ticks on active state.
     * @param {number} deltaTime 
     */
    update(deltaTime) {
        if (this.currentState) {
            this.currentState.update(this.owner, deltaTime);
        }
    }
}
