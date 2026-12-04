import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of an acceleration structure that contains geometry primitives.
 */
export class MTLPrimitiveAccelerationStructureDescriptor extends Metal.MTLAccelerationStructureDescriptor{
    /**
     * An array that contains the individual pieces of geometry that compose the acceleration structure.
     */
    geometryDescriptors: Metal.MTLAccelerationStructureGeometryDescriptor[]
    /**
     * The mode to use when handling timestamps before the start time.
     */
    motionStartBorderMode: Metal.MTLMotionBorderMode
    /**
     * The mode to use when handling timestamps after the end time.
     */
    motionEndBorderMode: Metal.MTLMotionBorderMode
    /**
     * The start time for the range of motion that the keyframe data describes.
     */
    motionStartTime: Swift.Float
    /**
     * The end time for the range of motion that the keyframe data describes.
     */
    motionEndTime: Swift.Float
    /**
     * The number of keyframes in the geometry data.
     */
    motionKeyframeCount: Swift.Int
    constructor();
}