import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of a list of triangle primitives, as motion keyframe data, to turn into an acceleration structure.
 */
export class MTLAccelerationStructureMotionTriangleGeometryDescriptor extends Metal.MTLAccelerationStructureGeometryDescriptor{
    /**
     * An array of motion keyframes, each containing triangle data.
     */
    vertexBuffers: Metal.MTLMotionKeyframeData[]
    vertexFormat: Metal.MTLAttributeFormat
    /**
     * The stride, in bytes, between vertices in each vertex buffer.
     */
    vertexStride: Swift.Int
    /**
     * A buffer that contains indices for the vertices that compose the triangle list.
     */
    indexBuffer: Metal.MTLBuffer
    /**
     * The offset, in bytes, to the first index in the buffer. 
     */
    indexBufferOffset: Swift.Int
    /**
     * The data type of indices in the index buffer.
     */
    indexType: Metal.MTLIndexType
    /**
     * The number of triangles in the buffers.
     */
    triangleCount: Swift.Int
    transformationMatrixBuffer: Metal.MTLBuffer
    transformationMatrixBufferOffset: Swift.Int
    constructor();
}