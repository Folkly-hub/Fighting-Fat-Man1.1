/**
 * Scene handling the Main Menu UI overlay state.
 */
export default class MainMenu {
    /**
     * @param {EventBus} eventBus 
     */
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.overlay = null;
    }

    /**
     * Initialize DOM links and active menus.
     */
    async init() {
        this.overlay = document.getElementById('menuOverlay');
        if (this.overlay) {
            this.overlay.classList.add('active');
        }

        this.bindEvents();
    }

    bindEvents() {
        const btnPlay = document.getElementById('btnPlay');
        const btnOptions = document.getElementById('btnOptions');

        if (btnPlay) {
            btnPlay.onclick = () => {
                // Switch scene to LOADING and request gameplay scene afterward
                this.eventBus.emit('scene:change_request', 'loading');
            };
        }

        if (btnOptions) {
            btnOptions.onclick = () => {
                console.log('Options Menu clicked (boilerplate skeleton)');
            };
        }
    }

    /**
     * Update loops.
     * @param {number} deltaTime 
     */
    update(deltaTime) {
        // No physics or mechanics required
    }

    /**
     * Frame draw calls.
     * @param {CanvasRenderingContext2D} ctx 
     * @param {number} interpolation 
     */
    draw(ctx, interpolation) {
        // Draw decorative canvas elements (e.g. game logo or particle graphics)
        ctx.fillStyle = '#0a0a0e';
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

        ctx.fillStyle = 'rgba(255, 62, 108, 0.05)';
        ctx.beginPath();
        ctx.arc(ctx.canvas.width * 0.5, ctx.canvas.height * 0.5, 200, 0, Math.PI * 2);
        ctx.fill();
    }

    /**
     * Discard menu overlays.
     */
    destroy() {
        if (this.overlay) {
            this.overlay.classList.remove('active');
        }
        
        const btnPlay = document.getElementById('btnPlay');
        const btnOptions = document.getElementById('btnOptions');
        if (btnPlay) btnPlay.onclick = null;
        if (btnOptions) btnOptions.onclick = null;
    }
}
