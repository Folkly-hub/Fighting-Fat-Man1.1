import ComboInputBuffer from './ComboInputBuffer.js';
import ComboDatabase from './ComboDatabase.js';

/**
 * Orchestrates player action combinations, updating buffers, and evaluating matches against databases.
 */
export default class ComboManager {
    /**
     * @param {EventBus} eventBus 
     * @param {ComboDatabase} database 
     */
    constructor(eventBus, database) {
        this.eventBus = eventBus;
        this.database = database || new ComboDatabase();
        this.inputBuffer = new ComboInputBuffer(0.5);
        this.currentNode = this.database.getRoot();

        this.setupListeners();
    }

    setupListeners() {
        if (this.eventBus) {
            this.eventBus.on('input:pressed', (action) => {
                this.registerInput(action);
            });
        }
    }

    /**
     * Register input and check tree.
     * @param {string} input 
     */
    registerInput(input) {
        this.inputBuffer.pushInput(input);
        
        // Traverse trie tree
        const nextNode = this.currentNode.getChild(input);
        
        if (nextNode) {
            this.currentNode = nextNode;
            
            // Check if full combo reached
            if (this.currentNode.combo) {
                this.triggerCombo(this.currentNode.combo);
                this.resetTraversal();
            }
        } else {
            // Path broken, try restarting from root using current input
            const rootNode = this.database.getRoot();
            const restartedNode = rootNode.getChild(input);
            
            if (restartedNode) {
                this.currentNode = restartedNode;
                if (this.currentNode.combo) {
                    this.triggerCombo(this.currentNode.combo);
                    this.resetTraversal();
                }
            } else {
                this.resetTraversal();
            }
        }
    }

    triggerCombo(combo) {
        if (this.eventBus) {
            this.eventBus.emit('combo:executed', combo.getName());
        }
        this.inputBuffer.clear();
    }

    resetTraversal() {
        this.currentNode = this.database.getRoot();
    }

    /**
     * Update managers. Keeps buffer timings fresh.
     * @param {number} deltaTime 
     */
    update(deltaTime) {
        this.inputBuffer.cleanStaleInputs();
        
        // If buffer gets empty, reset search traversal state
        if (this.inputBuffer.getSequence().length === 0) {
            this.resetTraversal();
        }
    }
}
