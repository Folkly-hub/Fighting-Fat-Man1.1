import ICharacter from './ICharacter.js';

/**
 * Abstract base class for game characters (Player, Enemies).
 * @abstract
 * @implements {ICharacter}
 */
export default class CharacterBase extends ICharacter {
    constructor(name = 'Character') {
        super();
        if (new.target === CharacterBase) {
            throw new TypeError('Cannot instantiate abstract class CharacterBase directly.');
        }

        // Properties
        this.MaxHP = 100;
        this.CurrentHP = 100;
        this.OverheatGauge = 0.0;
        this.MaxOverheatTime = 6.0; // seconds
        this.MaxOverheat = 6.0;
        this.CharacterState = 'idle';
        this.CharacterName = name;
        this.Animator = null;
        this.SpriteRenderer = null;

        // Overheat gauge system members
        this.isOverheated = false;
        this.overheatTimer = 0.0;
        this.resetTimer = 0.0;
        this.isNormalAttacking = false;
        this.attackTimer = 0.0;
        this.eventBus = null;
    }

    /**
     * Increase OverheatGauge.
     * @param {number} amount 
     */
    addOverheat(amount) {
        if (this.isOverheated) return;
        this.OverheatGauge = Math.min(this.MaxOverheatTime, this.OverheatGauge + amount);
        
        if (this.eventBus) {
            this.eventBus.emit('player:overheat_changed', {
                current: this.OverheatGauge,
                max: this.MaxOverheatTime
            });
        }

        if (this.OverheatGauge >= this.MaxOverheatTime) {
            this.isOverheated = true;
            this.CharacterState = 'overheated';
            if (this.eventBus) {
                this.eventBus.emit('player:overheated');
            }
        }
    }

    /**
     * Update the overheat timers.
     * @param {number} deltaTime 
     */
    updateOverheat(deltaTime) {
        this.resetTimer += deltaTime;
        if (this.resetTimer >= 10.0) {
            this.resetTimer -= 10.0;
            this.resetOverheat();
        }

        if (this.isOverheated) {
            this.overheatTimer += deltaTime;
        } else {
            this.overheatTimer = 0.0;
        }
    }

    /**
     * Reset overheat state.
     */
    resetOverheat() {
        this.OverheatGauge = 0.0;
        this.isOverheated = false;
        this.overheatTimer = 0.0;
        if (this.CharacterState === 'overheated') {
            this.CharacterState = 'idle';
        }
        if (this.eventBus) {
            this.eventBus.emit('player:overheat_changed', {
                current: this.OverheatGauge,
                max: this.MaxOverheatTime
            });
        }
    }

    /**
     * Check if character is controllable.
     * @returns {boolean}
     */
    canControl() {
        return !this.isOverheated;
    }

    /**
     * @abstract
     */
    move() {
        // No implementation
    }

    /**
     * @abstract
     */
    jump() {
        // No implementation
    }

    /**
     * @abstract
     */
    attack() {
        // No implementation
    }

    /**
     * @abstract
     */
    takeDamage() {
        // No implementation
    }

    /**
     * @abstract
     */
    heal() {
        // No implementation
    }

    /**
     * @abstract
     */
    die() {
        // No implementation
    }

    /**
     * @abstract
     */
    update(deltaTime) {
        this.updateOverheat(deltaTime);

        if (this.CharacterState === 'attacking') {
            if (this.isNormalAttacking) {
                this.addOverheat(deltaTime);
            }
            
            this.attackTimer -= deltaTime;
            if (this.attackTimer <= 0) {
                this.CharacterState = this.isOverheated ? 'overheated' : 'idle';
                this.attackTimer = 0;
                this.isNormalAttacking = false;
            }
        }
    }

    /**
     * @abstract
     */
    reset() {
        // No implementation
    }
}
