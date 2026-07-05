import ComboNode from './ComboNode.js';

/**
 * Registry containing possible combo chains, built into a Prefix Tree (Trie) search structure.
 */
export default class ComboDatabase {
    constructor() {
        this.root = new ComboNode();
    }

    /**
     * Add a combo path to the database.
     * @param {ICombo} combo 
     */
    registerCombo(combo) {
        const sequence = combo.getSequence();
        let currentNode = this.root;

        for (const input of sequence) {
            let nextNode = currentNode.getChild(input);
            if (!nextNode) {
                nextNode = new ComboNode(input);
                currentNode.addChild(input, nextNode);
            }
            currentNode = nextNode;
        }

        currentNode.combo = combo;
    }

    /**
     * Fetch root node to initiate tree traversals.
     * @returns {ComboNode}
     */
    getRoot() {
        return this.root;
    }
}
