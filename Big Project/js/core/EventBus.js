/**
 * A standard publish-subscribe event dispatch system for decoupling managers and entities.
 */
export default class EventBus {
    constructor() {
        this.listeners = new Map();
    }

    /**
     * Subscribe to an event.
     * @param {string} eventName 
     * @param {Function} callback 
     */
    on(eventName, callback) {
        if (!this.listeners.has(eventName)) {
            this.listeners.set(eventName, []);
        }
        this.listeners.get(eventName).push(callback);
    }

    /**
     * Unsubscribe from an event.
     * @param {string} eventName 
     * @param {Function} callback 
     */
    off(eventName, callback) {
        if (!this.listeners.has(eventName)) return;
        const list = this.listeners.get(eventName);
        const index = list.indexOf(callback);
        if (index !== -1) {
            list.splice(index, 1);
        }
    }

    /**
     * Publish/trigger an event.
     * @param {string} eventName 
     * @param {*} data 
     */
    emit(eventName, data) {
        if (!this.listeners.has(eventName)) return;
        const list = this.listeners.get(eventName);
        // Create copy to prevent concurrent modification errors during callback execution
        const listCopy = [...list];
        for (const callback of listCopy) {
            callback(data);
        }
    }

    /**
     * Clear all registered listeners.
     */
    clear() {
        this.listeners.clear();
    }
}
