/**
 * Interface contract for characters defining common operations and properties.
 * @interface
 */
export default class ICharacter {
    /**
     * Trigger horizontal displacement/movement logic.
     * @param {number} direction - Direction modifier (-1 for left, 1 for right).
     */
    move(direction) {
        throw new Error('move must be implemented');
    }

    /**
     * Trigger character vertical jump sequence.
     */
    jump() {
        throw new Error('jump must be implemented');
    }

    /**
     * Trigger primary/secondary attack actions.
     * @param {string} type - Identifier of attack type.
     */
    attack(type) {
        throw new Error('attack must be implemented');
    }

    /**
     * Deduct health from character.
     * @param {number} amount 
     */
    takeDamage(amount) {
        throw new Error('takeDamage must be implemented');
    }

    /**
     * Add health to character.
     * @param {number} amount 
     */
    heal(amount) {
        throw new Error('heal must be implemented');
    }

    /**
     * Trigger character death procedures.
     */
    die() {
        throw new Error('die must be implemented');
    }

    /**
     * Tick updates.
     * @param {number} deltaTime 
     */
    update(deltaTime) {
        throw new Error('update must be implemented');
    }

    /**
     * Reset character state to default configs.
     */
    reset() {
        throw new Error('reset must be implemented');
    }
}
