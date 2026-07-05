/**
 * Listens to keyboard, touch, and UI virtual controller events to manage active game inputs.
 */
export default class InputManager {
    /**
     * @param {EventBus} eventBus 
     */
    constructor(eventBus) {
        this.eventBus = eventBus;
        
        // Maps virtual actions to active boolean states
        this.actionStates = new Map();
        // Tracks actions triggered on this exact frame
        this.justPressedActions = new Set();
        
        // Maps key codes to action names
        this.keyBindings = new Map();
        
        this.init();
    }

    init() {
        this.setupDefaultKeybindings();
        this.setupKeyboardListeners();
        this.setupVirtualButtonListeners();
    }

    setupDefaultKeybindings() {
        // Standard WASD/Arrow bindings
        this.keyBindings.set('KeyA', 'move_left');
        this.keyBindings.set('ArrowLeft', 'move_left');
        this.keyBindings.set('KeyD', 'move_right');
        this.keyBindings.set('ArrowRight', 'move_right');
        this.keyBindings.set('Space', 'jump');
        this.keyBindings.set('KeyJ', 'attack');
        this.keyBindings.set('KeyU', 'skill_x');
        this.keyBindings.set('KeyI', 'skill_y');
        this.keyBindings.set('KeyO', 'skill_z');
    }

    setupKeyboardListeners() {
        window.addEventListener('keydown', (e) => {
            const action = this.keyBindings.get(e.code);
            if (action) {
                this.setButtonState(action, true);
            }
        });

        window.addEventListener('keyup', (e) => {
            const action = this.keyBindings.get(e.code);
            if (action) {
                this.setButtonState(action, false);
            }
        });
    }

    setupVirtualButtonListeners() {
        // Wait for DOM content to finish loading to hook virtual controller buttons
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.bindVirtualButtons());
        } else {
            this.bindVirtualButtons();
        }
    }

    bindVirtualButtons() {
        const buttonMappings = [
            { id: 'btnLeft', action: 'move_left' },
            { id: 'btnRight', action: 'move_right' },
            { id: 'btnJump', action: 'jump' },
            { id: 'btnAttack', action: 'attack' },
            { id: 'btnX', action: 'skill_x' },
            { id: 'btnY', action: 'skill_y' },
            { id: 'btnZ', action: 'skill_z' }
        ];

        for (const binding of buttonMappings) {
            const element = document.getElementById(binding.id);
            if (element) {
                // Attach touch start/end events for mobile responsiveness
                element.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    element.classList.add('active');
                    this.setButtonState(binding.action, true);
                }, { passive: false });

                element.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    element.classList.remove('active');
                    this.setButtonState(binding.action, false);
                }, { passive: false });

                // Fallback click/mouse listeners for web testing
                element.addEventListener('mousedown', (e) => {
                    element.classList.add('active');
                    this.setButtonState(binding.action, true);
                });

                element.addEventListener('mouseup', (e) => {
                    element.classList.remove('active');
                    this.setButtonState(binding.action, false);
                });

                element.addEventListener('mouseleave', () => {
                    element.classList.remove('active');
                    this.setButtonState(binding.action, false);
                });
            }
        }
    }

    /**
     * Map or update key bindings dynamically.
     * @param {string} keyCode 
     * @param {string} actionName 
     */
    mapAction(keyCode, actionName) {
        this.keyBindings.set(keyCode, actionName);
    }

    /**
     * Set explicit activation value for action states.
     * @param {string} action 
     * @param {boolean} isActive 
     */
    setButtonState(action, isActive) {
        const wasActive = this.actionStates.get(action) || false;
        
        if (isActive && !wasActive) {
            this.justPressedActions.add(action);
            if (this.eventBus) {
                this.eventBus.emit('input:pressed', action);
            }
        } else if (!isActive && wasActive) {
            if (this.eventBus) {
                this.eventBus.emit('input:released', action);
            }
        }

        this.actionStates.set(action, isActive);
    }

    /**
     * Check if a specific game action is currently active.
     * @param {string} actionName 
     * @returns {boolean}
     */
    isActionActive(actionName) {
        return this.actionStates.get(actionName) || false;
    }

    /**
     * Check if a specific game action was triggered on this frame.
     * @param {string} actionName 
     * @returns {boolean}
     */
    isActionJustPressed(actionName) {
        return this.justPressedActions.has(actionName);
    }

    /**
     * Reset frame-based inputs. Called at end of fixed update.
     */
    clearJustPressed() {
        this.justPressedActions.clear();
    }
}
