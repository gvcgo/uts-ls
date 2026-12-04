import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Options that describe which tasks you can perform on an acceleration structure and how the system performs those tasks.
 */
export class MTLAccelerationStructureUsage{
    /**
     * Creates new usage options from a raw integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option that specifies that you can refit the acceleration structure if the geometry changes.
     */
    static refit: Metal.MTLAccelerationStructureUsage
    /**
     * An option that specifies that Metal needs to build the acceleration structure quickly, even if that reduces ray-tracing performance.
     */
    static preferFastBuild: Metal.MTLAccelerationStructureUsage
    /**
     * An option that specifies that Metal needs to allow larger ray-tracing limits for the acceleration structure.
     */
    static extendedLimits: Metal.MTLAccelerationStructureUsage
}