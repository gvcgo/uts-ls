import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of an instance in an instanced geometry acceleration structure.
 */
export class MTLAccelerationStructureInstanceDescriptor{
    /**
     * Creates a new acceleration structure instance.
     */
    constructor();
    /**
     * Creates a new acceleration structure instance.
     * @paramLabel transformationMatrix
     * @paramLabel options
     * @paramLabel mask
     * @paramLabel intersectionFunctionTableOffset
     * @paramLabel accelerationStructureIndex
     */
    constructor(transformationMatrix: Metal._MTLPackedFloat4x3, options: Metal.MTLAccelerationStructureInstanceOptions, mask: Swift.UInt32, intersectionFunctionTableOffset: Swift.UInt32, accelerationStructureIndex: Swift.UInt32);
}