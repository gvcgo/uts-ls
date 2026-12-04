import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The render stages at which a synchronization command is triggered.
 */
export class MTLRenderStages{
    /**
     * Initializes a render stage from a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The vertex rendering stage.
     */
    static vertex: Metal.MTLRenderStages
    /**
     * The fragment rendering stage.
     */
    static fragment: Metal.MTLRenderStages
    /**
     * The tile rendering stage.
     */
    static tile: Metal.MTLRenderStages
    static object: Metal.MTLRenderStages
    static mesh: Metal.MTLRenderStages
}