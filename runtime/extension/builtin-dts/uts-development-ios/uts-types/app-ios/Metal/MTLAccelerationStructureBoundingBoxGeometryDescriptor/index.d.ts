import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of a list of bounding boxes to turn into an acceleration structure.
 */
export class MTLAccelerationStructureBoundingBoxGeometryDescriptor extends Metal.MTLAccelerationStructureGeometryDescriptor{
    /**
     * A buffer that contains bounding box data.
     */
    boundingBoxBuffer: Metal.MTLBuffer
    /**
     * The offset, in bytes, to the first bounding box in the buffer.
     */
    boundingBoxBufferOffset: Swift.Int
    /**
     * The stride, in bytes, between bounding boxes in the buffer.
     */
    boundingBoxStride: Swift.Int
    /**
     * The number of bounding boxes in the bounding box buffer.
     */
    boundingBoxCount: Swift.Int
    constructor();
}