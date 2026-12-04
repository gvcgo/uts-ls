import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of a list of triangle primitives to turn into an acceleration structure.
 */
export class MTLAccelerationStructureTriangleGeometryDescriptor extends Metal.MTLAccelerationStructureGeometryDescriptor{
    /**
     * A buffer  that contains vertex data.
     */
    vertexBuffer: Metal.MTLBuffer
    /**
     * The offset, in bytes, for the first vertex in the vertex buffer.
     */
    vertexBufferOffset: Swift.Int
    vertexFormat: Metal.MTLAttributeFormat
    /**
     * The stride, in bytes, between vertices in the vertex buffer.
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