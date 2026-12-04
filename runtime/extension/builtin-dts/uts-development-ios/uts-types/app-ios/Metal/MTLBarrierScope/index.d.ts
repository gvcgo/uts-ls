import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Describes the types of resources that a barrier operates on.
 */
export class MTLBarrierScope{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The barrier affects any buffer objects.
     */
    static buffers: Metal.MTLBarrierScope
    /**
     * The barrier affects textures.
     */
    static textures: Metal.MTLBarrierScope
}