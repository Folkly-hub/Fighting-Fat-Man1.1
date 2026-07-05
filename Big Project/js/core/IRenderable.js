/**
 * Abstract interface for components that can render elements to the Canvas context.
 * @interface
 */
export default class IRenderable {
    /**
     * Draw visual artifacts using the canvas rendering context.
     * @param {CanvasRenderingContext2D} ctx 
     * @param {number} interpolationFactor - Factor for smoothing animation positions between fixed ticks.
     */
    draw(ctx, interpolationFactor) {
        throw new Error('draw must be implemented');
    }
}
