import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAEmitterLayerRenderMode{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Particles are rendered unordered. This mode uses source-over compositing.
     */
    static unordered: QuartzCore.CAEmitterLayerRenderMode
    /**
     * Particles are rendered oldest first. This mode uses source-over compositing.
     */
    static oldestFirst: QuartzCore.CAEmitterLayerRenderMode
    /**
     * Particles are rendered oldest last. This mode uses source-over compositing.
     */
    static oldestLast: QuartzCore.CAEmitterLayerRenderMode
    /**
     * Particles are rendered from back to front, sorted by z-position. This mode uses source-over compositing.
     */
    static backToFront: QuartzCore.CAEmitterLayerRenderMode
    /**
     * The particles are rendered using source-additive compositing.
     */
    static additive: QuartzCore.CAEmitterLayerRenderMode
}