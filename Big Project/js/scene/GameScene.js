import Player from '../character/player/Player.js';
import PlayerController from '../character/player/PlayerController.js';
import Enemy from '../character/enemy/Enemy.js';
import EnemyController from '../character/enemy/EnemyController.js';
import EnemyAI from '../character/enemy/EnemyAI.js';
import ComboDatabase from '../combo/ComboDatabase.js';
import ComboManager from '../combo/ComboManager.js';
import HUD from '../ui/HUD.js';
import { CONFIG } from '../core/Config.js';

/**
 * Main gameplay scene coordinating players, enemies, combos, and UI loops.
 */
export default class GameScene {
    /**
     * @param {EventBus} eventBus 
     * @param {InputManager} inputManager 
     */
    constructor(eventBus, inputManager) {
        this.eventBus = eventBus;
        this.inputManager = inputManager;

        // Managers & components
        this.hud = null;
        this.comboManager = null;

        // Entities
        this.player = null;
        this.playerController = null;
        this.enemies = [];
    }

    async init() {
        // Initialize UI components
        this.hud = new HUD(this.eventBus);

        // Instantiate characters
        this.player = new Player();
        this.playerController = new PlayerController(this.player, this.inputManager);

        const enemy = new Enemy('Grunt');
        const enemyAI = new EnemyAI(enemy);
        const enemyController = new EnemyController(enemy, enemyAI);
        this.enemies.push({ instance: enemy, controller: enemyController });

        // Build combo structures
        const comboDatabase = new ComboDatabase();
        this.comboManager = new ComboManager(this.eventBus, comboDatabase);

        // Broadcast initial states to hook HUD bars
        this.eventBus.emit('player:hp_changed', { current: this.player.CurrentHP, max: this.player.MaxHP });
        this.eventBus.emit('player:overheat_changed', { current: this.player.OverheatGauge, max: this.player.MaxOverheatTime });
    }

    update(deltaTime) {
        // Update player controls
        if (this.playerController) {
            this.playerController.update(deltaTime);
        }

        // Update player model
        if (this.player) {
            this.player.update(deltaTime);
        }

        // Update enemy controls and states
        const context = { playerPosition: { x: 0, y: 0 } };
        for (const enemyData of this.enemies) {
            enemyData.controller.update(context, deltaTime);
        }

        // Update Combo Manager
        if (this.comboManager) {
            this.comboManager.update(deltaTime);
        }

        // Update HUD (cooldown clocks, etc.)
        if (this.hud) {
            this.hud.update(deltaTime);
        }
    }

    draw(ctx, interpolation) {
        // Render gameplay background bounds
        ctx.fillStyle = '#0f0f15';
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

        // Render Ground plane (2.5D visual floor)
        ctx.fillStyle = '#1b1b24';
        ctx.fillRect(0, ctx.canvas.height * 0.65, ctx.canvas.width, ctx.canvas.height * 0.35);

        ctx.strokeStyle = '#2b2b3a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, ctx.canvas.height * 0.65);
        ctx.lineTo(ctx.canvas.width, ctx.canvas.height * 0.65);
        ctx.stroke();

        // Render character placeholders (Player / Enemies)
        ctx.fillStyle = '#ff3e6c';
        ctx.fillRect(ctx.canvas.width * 0.3, ctx.canvas.height * 0.5, 50, 100); // Player box

        ctx.fillStyle = '#00f0ff';
        ctx.fillRect(ctx.canvas.width * 0.7, ctx.canvas.height * 0.5, 50, 100); // Enemy box
    }

    destroy() {
        if (this.hud) {
            this.hud.hide();
        }
        this.enemies = [];
        this.player = null;
        this.playerController = null;
    }
}
