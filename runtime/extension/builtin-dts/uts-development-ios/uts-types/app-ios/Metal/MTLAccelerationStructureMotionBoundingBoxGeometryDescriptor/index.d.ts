import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of a list of bounding boxes, as motion keyframe data, to turn into an acceleration structure.
 */
export class MTLAccelerationStructureMotionBoundingBoxGeometryDescriptor extends Metal.MTLAccelerationStructureGeometryDescriptor{
    /**
     * A array of motion keyframes, each containing bounding box data.
     */
    boundingBoxBuffers: Metal.MTLMotionKeyframeData[]
    /**
     * The stride, in bytes, between bounding boxes in each buffer.
     */
    boundingBoxStride: Swift.Int
    /**
     * The number of bounding boxes in each bounding box buffer.
     */
    boundingBoxCount: Swift.Int
    constructor();
}