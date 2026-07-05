/**
 * Decision-making container for enemy behaviors.
 */
export default class EnemyAI {
    /**
     * @param {Enemy} enemy 
     */
    constructor(enemy) {
        this.enemy = enemy;
    }

    /**
     * Compute next behavior state.
     * @param {Object} context - Game context data (like Player position).
     * @param {number} deltaTime 
     */
    decide(context, deltaTime) {
        // Empty skeleton
    }
}
