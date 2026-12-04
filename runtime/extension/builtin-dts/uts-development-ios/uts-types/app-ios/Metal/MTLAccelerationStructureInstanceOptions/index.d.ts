import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Options for adjusting the behavior of an instanced acceleration structure.
 */
export class MTLAccelerationStructureInstanceOptions{
    /**
     * Creates new usage options from a raw integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * An option that turns off culling for this instance if ray intersector has culling enabled.
     */
    static disableTriangleCulling: Metal.MTLAccelerationStructureInstanceOptions
    /**
     * Specifies that the instance specifies front facing triangles in counter-clockwise order.
     */
    static triangleFrontFacingWindingCounterClockwise: Metal.MTLAccelerationStructureInstanceOptions
    /**
     * Specifies that intersectors should treat the instance as opaque.
     */
    static opaque: Metal.MTLAccelerationStructureInstanceOptions
    /**
     * Specifies that intersectors should treat the instance as non-opaque.
     */
    static nonOpaque: Metal.MTLAccelerationStructureInstanceOptions
}