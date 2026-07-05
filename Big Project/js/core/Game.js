import EventBus from './EventBus.js';
import ResourceManager from './ResourceManager.js';
import TimeManager from './TimeManager.js';
import InputManager from './InputManager.js';
import SceneManager from './SceneManager.js';
import GameLoop from './GameLoop.js';
import { CONFIG } from './Config.js';

/**
 * Main game coordinator class. Handles initial setup and links loop updates to managers.
 */
export default class Game {
    constructor() {
        this.eventBus = new EventBus();
        this.resourceManager = new ResourceManager(this.eventBus);
        this.timeManager = new TimeManager();
        this.inputManager = new InputManager(this.eventBus);
        this.sceneManager = new SceneManager(this.eventBus);
        this.gameLoop = new GameLoop(CONFIG.TARGET_FPS);
        
        this.canvas = null;
        this.ctx = null;
    }

    /**
     * Initializes engine parameters and bindings.
     * @param {string} canvasId 
     */
    init(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            throw new Error(`Canvas element with ID "${canvasId}" not found.`);
        }

        this.ctx = this.canvas.getContext('2d');
        
        // Adjust Canvas dimension scaling
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        this.setupEventHandlers();
    }

    setupEventHandlers() {
        // Toggle system paused status
        this.eventBus.on('game:pause_toggle', () => {
            const isPaused = this.timeManager.togglePause();
            if (isPaused) {
                this.eventBus.emit('game:paused');
            } else {
                this.eventBus.emit('game:resumed');
            }
        });
    }

    resizeCanvas() {
        const container = this.canvas.parentElement;
        const width = container.clientWidth;
        const height = container.clientHeight;
        
        // Set canvas buffer sizes to native container aspect bounds
        this.canvas.width = width;
        this.canvas.height = height;
    }

    /**
     * Start the execution loops.
     */
    start() {
        this.gameLoop.start(
            (dt) => this.update(dt),
            (interpolation) => this.draw(interpolation)
        );
    }

    /**
     * Stop the execution loops.
     */
    stop() {
        this.gameLoop.stop();
    }

    /**
     * Centralized fixed update loop.
     * @param {number} deltaTime 
     */
    update(deltaTime) {
        this.timeManager.update(deltaTime);
        const gameDelta = this.timeManager.getGameDelta(deltaTime);
        
        this.sceneManager.update(gameDelta);
        this.inputManager.clearJustPressed();
    }

    /**
     * Centralized drawing/render loop.
     * @param {number} interpolation 
     */
    draw(interpolation) {
        // Clear frame buffer
        this.ctx.fillStyle = '#0a0a0e';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Delegate scene rendering
        this.sceneManager.draw(this.ctx, interpolation);
    }
}
