/**
 * Node within the combo execution prefix-trie.
 */
export default class ComboNode {
    /**
     * @param {string} inputKey - The input that moves into this node.
     */
    constructor(inputKey = '') {
        this.inputKey = inputKey;
        this.children = new Map(); // Maps input -> ComboNode
        this.combo = null; // References the ICombo if this path forms a completed combo
    }

    /**
     * Bind a child node to an input character.
     * @param {string} input 
     * @param {ComboNode} childNode 
     */
    addChild(input, childNode) {
        this.children.set(input, childNode);
    }

    /**
     * Fetch child node matching input key.
     * @param {string} input 
     * @returns {ComboNode|null}
     */
    getChild(input) {
        return this.children.get(input) || null;
    }
}
