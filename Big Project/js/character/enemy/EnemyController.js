/**
 * Handles character interactions and triggers AI decisions.
 */
export default class EnemyController {
    /**
     * @param {Enemy} enemy 
     * @param {EnemyAI} ai 
     */
    constructor(enemy, ai) {
        this.enemy = enemy;
        this.ai = ai;
    }

    /**
     * Update loops mapping AI decisions to the enemy character model.
     * @param {Object} context 
     * @param {number} deltaTime 
     */
    update(context, deltaTime) {
        if (this.ai) {
            this.ai.decide(context, deltaTime);
        }
        
        if (this.enemy) {
            this.enemy.update(deltaTime);
        }
    }
}
