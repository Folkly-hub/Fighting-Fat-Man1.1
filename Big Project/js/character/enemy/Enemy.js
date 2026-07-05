import CharacterBase from '../base/CharacterBase.js';

/**
 * Concrete class representing the enemy character.
 * @extends {CharacterBase}
 */
export default class Enemy extends CharacterBase {
    constructor(name = 'Enemy') {
        super(name);
    }

    /**
     * @override
     */
    move(direction) {
        // Empty implementation
    }

    /**
     * @override
     */
    jump() {
        // Empty implementation
    }

    /**
     * @override
     */
    attack(type) {
        // Empty implementation
    }

    /**
     * @override
     */
    takeDamage(amount) {
        // Empty implementation
    }

    /**
     * @override
     */
    heal(amount) {
        // Empty implementation
    }

    /**
     * @override
     */
    die() {
        // Empty implementation
    }

    /**
     * @override
     */
    update(deltaTime) {
        // Empty implementation
    }

    /**
     * @override
     */
    reset() {
        // Empty implementation
    }
}
