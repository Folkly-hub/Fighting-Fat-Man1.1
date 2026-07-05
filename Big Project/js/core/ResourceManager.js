/**
 * Manages game resource loading and visual asset caching.
 */
export default class ResourceManager {
    /**
     * @param {EventBus} eventBus 
     */
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.assets = new Map();
        this.queue = [];
        this.totalAssets = 0;
        this.loadedAssets = 0;
    }

    /**
     * Queue asset path for preloading.
     * @param {string} key 
     * @param {string} path 
     * @param {string} type - 'image', 'sound', 'shader', etc.
     */
    enqueue(key, path, type) {
        this.queue.push({ key, path, type });
        this.totalAssets++;
    }

    /**
     * Trigger loading on all queued elements.
     * @returns {Promise<Map>}
     */
    async loadAll() {
        if (this.queue.length === 0) {
            return this.assets;
        }

        const promises = this.queue.map(item => this.loadAsset(item));
        await Promise.all(promises);
        this.queue = [];
        return this.assets;
    }

    /**
     * Resolve resource loader logic based on type.
     */
    async loadAsset({ key, path, type }) {
        try {
            let asset;
            if (type === 'image') {
                asset = await this.loadImage(path);
            } else if (type === 'sound') {
                asset = await this.loadSound(path);
            } else if (type === 'shader') {
                asset = await this.loadTextFile(path);
            } else {
                throw new Error(`Unsupported asset type: ${type}`);
            }

            this.assets.set(key, asset);
            this.loadedAssets++;

            const progress = this.loadedAssets / this.totalAssets;
            // Emit progress event
            if (this.eventBus) {
                this.eventBus.emit('resource:progress', { progress, key });
            }
        } catch (error) {
            console.error(`Failed to load asset "${key}" from: ${path}`, error);
        }
    }

    loadImage(path) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = path;
            img.onload = () => resolve(img);
            img.onerror = (err) => reject(err);
        });
    }

    loadSound(path) {
        return new Promise((resolve, reject) => {
            const audio = new Audio();
            audio.src = path;
            audio.oncanplaythrough = () => resolve(audio);
            audio.onerror = (err) => reject(err);
        });
    }

    async loadTextFile(path) {
        const response = await fetch(path);
        if (!response.ok) {
            throw new Error(`HTTP error fetching path: ${path}`);
        }
        return await response.text();
    }

    /**
     * Retrieve asset from registry.
     * @param {string} key 
     */
    get(key) {
        return this.assets.get(key);
    }
}
