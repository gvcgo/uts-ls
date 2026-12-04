import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of an instance in an instanced geometry acceleration structure, with the instance including a user identifier and motion data for the instance.
 */
export class MTLAccelerationStructureMotionInstanceDescriptor{
    /**
     * Creates a new acceleration structure instance.
     */
    constructor();
    /**
     * Creates a new acceleration structure instance.
     * @paramLabel options
     * @paramLabel mask
     * @paramLabel intersectionFunctionTableOffset
     * @paramLabel accelerationStructureIndex
     * @paramLabel userID
     * @paramLabel motionTransformsStartIndex
     * @paramLabel motionTransformsCount
     * @paramLabel motionStartBorderMode
     * @paramLabel motionEndBorderMode
     * @paramLabel motionStartTime
     * @paramLabel motionEndTime
     */
    constructor(options: Metal.MTLAccelerationStructureInstanceOptions, mask: Swift.UInt32, intersectionFunctionTableOffset: Swift.UInt32, accelerationStructureIndex: Swift.UInt32, userID: Swift.UInt32, motionTransformsStartIndex: Swift.UInt32, motionTransformsCount: Swift.UInt32, motionStartBorderMode: Metal.MTLMotionBorderMode, motionEndBorderMode: Metal.MTLMotionBorderMode, motionStartTime: Swift.Float, motionEndTime: Swift.Float);
}