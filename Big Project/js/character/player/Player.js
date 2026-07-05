import CharacterBase from '../base/CharacterBase.js';

/**
 * Concrete class representing the player character.
 * @extends {CharacterBase}
 */
export default class Player extends CharacterBase {
    constructor() {
        super('Player');
    }

    /**
     * @override
     */
    move(direction) {
        if (!this.canControl()) return;
        // Empty implementation
    }

    /**
     * @override
     */
    jump() {
        if (!this.canControl()) return;
        // Empty implementation
    }

    /**
     * @override
     */
    attack(type) {
        if (!this.canControl()) return;
        
        if (type === 'normal') {
            this.CharacterState = 'attacking';
            this.isNormalAttacking = true;
            this.attackTimer = 0.5; // Each punch contributes 0.5s of punching state duration
        } else {
            this.CharacterState = 'attacking';
            this.isNormalAttacking = false;
            this.attackTimer = 0.5;
        }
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
        super.update(deltaTime);
    }

    /**
     * @override
     */
    reset() {
        this.resetOverheat();
    }
}
