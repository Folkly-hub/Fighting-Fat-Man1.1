/**
 * Scene displaying loader widgets, fetching resources, and advancing into gameplays.
 */
export default class LoadingScene {
    /**
     * @param {EventBus} eventBus 
     * @param {ResourceManager} resourceManager 
     */
    constructor(eventBus, resourceManager) {
        this.eventBus = eventBus;
        this.resourceManager = resourceManager;
        this.overlay = null;
        this.progressBar = null;
        this.simulatedProgress = 0;
    }

    async init() {
        this.overlay = document.getElementById('loadingOverlay');
        this.progressBar = document.getElementById('loadingProgressBar');
        
        if (this.overlay) {
            this.overlay.classList.add('active');
        }

        if (this.progressBar) {
            this.progressBar.style.width = '0%';
        }

        this.simulatedProgress = 0;

        // Populate resource loading queues (examples)
        this.resourceManager.enqueue('img_player', 'assets/images/player.png', 'image');
        this.resourceManager.enqueue('img_enemy', 'assets/images/enemy.png', 'image');
        
        // Trigger resources loading
        await this.resourceManager.loadAll();
    }

    update(deltaTime) {
        // Increment loading bar simulation progress
        if (this.simulatedProgress < 1.0) {
            this.simulatedProgress += deltaTime * 1.5; // Simulate quick loader
            
            if (this.simulatedProgress >= 1.0) {
                this.simulatedProgress = 1.0;
                // Switch scene to gameplay
                this.eventBus.emit('scene:change_request', 'gameplay');
            }

            if (this.progressBar) {
                this.progressBar.style.width = `${this.simulatedProgress * 100}%`;
            }
        }
    }

    draw(ctx, interpolation) {
        // Draw loading background
        ctx.fillStyle = '#0a0a0e';
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

        // Circular background glow
        ctx.fillStyle = 'rgba(0, 240, 255, 0.05)';
        ctx.beginPath();
        ctx.arc(ctx.canvas.width * 0.5, ctx.canvas.height * 0.5, 150, 0, Math.PI * 2);
        ctx.fill();
    }

    destroy() {
        if (this.overlay) {
            this.overlay.classList.remove('active');
        }
    }
}
