/**
 * Manages rendering states and visual styling for Virtual action skill buttons.
 */
export default class SkillButtons {
    constructor() {
        this.buttons = new Map();
        this.cooldowns = new Map();
    }

    /**
     * Map skill button container.
     * @param {string} key 
     * @param {string} elementId 
     */
    registerButton(key, elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            this.buttons.set(key, element);
            this.cooldowns.set(key, 0.0);
        }
    }

    /**
     * Set visual cooldown timer layer.
     * @param {string} key 
     * @param {number} remainingTime - in seconds
     */
    setCooldown(key, remainingTime) {
        if (!this.cooldowns.has(key)) return;
        
        this.cooldowns.set(key, Math.max(0, remainingTime));
        const btn = this.buttons.get(key);
        
        if (btn) {
            if (remainingTime > 0) {
                btn.style.opacity = '0.4';
                btn.style.pointerEvents = 'none';
            } else {
                btn.style.opacity = '1.0';
                btn.style.pointerEvents = 'auto';
            }
        }
    }

    /**
     * Progress cooldown rates.
     * @param {number} deltaTime 
     */
    update(deltaTime) {
        for (const [key, val] of this.cooldowns.entries()) {
            if (val > 0) {
                this.setCooldown(key, val - deltaTime);
            }
        }
    }
}
