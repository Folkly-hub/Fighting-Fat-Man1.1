/**
 * Manages game scenes (MainMenu, LoadingScene, GameScene) and orchestrates transition phases.
 */
export default class SceneManager {
    /**
     * @param {EventBus} eventBus 
     */
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.scenes = new Map();
        this.activeScene = null;

        this.setupListeners();
    }

    setupListeners() {
        this.eventBus.on('scene:change_request', (sceneName) => {
            this.changeScene(sceneName);
        });
    }

    /**
     * Register a scene.
     * @param {string} name 
     * @param {Object} sceneInstance - Scene class implementing init, update, draw, and destroy.
     */
    registerScene(name, sceneInstance) {
        this.scenes.set(name, sceneInstance);
    }

    /**
     * Switch current active scene.
     * @param {string} name 
     */
    async changeScene(name) {
        if (!this.scenes.has(name)) {
            console.error(`Scene "${name}" is not registered in SceneManager.`);
            return;
        }

        if (this.activeScene) {
            this.activeScene.destroy();
        }

        const nextScene = this.scenes.get(name);
        this.activeScene = nextScene;
        
        await nextScene.init();

        this.eventBus.emit('scene:changed', name);
    }

    /**
     * Update loop call delegated to active scene.
     * @param {number} deltaTime 
     */
    update(deltaTime) {
        if (this.activeScene && typeof this.activeScene.update === 'function') {
            this.activeScene.update(deltaTime);
        }
    }

    /**
     * Draw loop call delegated to active scene.
     * @param {CanvasRenderingContext2D} ctx 
     * @param {number} interpolation 
     */
    draw(ctx, interpolation) {
        if (this.activeScene && typeof this.activeScene.draw === 'function') {
            this.activeScene.draw(ctx, interpolation);
        }
    }
}
