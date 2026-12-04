import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of an acceleration structure that derives from instances of primitive acceleration structures.
 */
export class MTLInstanceAccelerationStructureDescriptor extends Metal.MTLAccelerationStructureDescriptor{
    /**
     * A buffer that contains descriptions of each instance in the acceleration structure.
     */
    instanceDescriptorBuffer: Metal.MTLBuffer
    /**
     * The offset, in bytes, to the descripton of the first instance.
     */
    instanceDescriptorBufferOffset: Swift.Int
    /**
     * The stride, in bytes, between instance descriptions.
     */
    instanceDescriptorStride: Swift.Int
    /**
     * The number of instances in the instance descriptor buffer.
     */
    instanceCount: Swift.Int
    /**
     * The bottom-level acceleration structures that instances use in the instance acceleration structure .
     */
    instancedAccelerationStructures: Metal.MTLAccelerationStructure[]
    /**
     * The format of the instance data in the descriptor buffer.
     */
    instanceDescriptorType: Metal.MTLAccelerationStructureInstanceDescriptorType
    /**
     * A buffer that contains descriptions of each motion transform in the acceleration structure. 
     */
    motionTransformBuffer: Metal.MTLBuffer
    /**
     * The offset, in bytes, to the descripton of the first motion transform.
     */
    motionTransformBufferOffset: Swift.Int
    /**
     * The number of motion transforms in the motion transform buffer.
     */
    motionTransformCount: Swift.Int
    constructor();
}