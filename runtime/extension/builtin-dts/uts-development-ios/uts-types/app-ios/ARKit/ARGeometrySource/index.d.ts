import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Mesh data in a buffer-based array.
 */
export class ARGeometrySource extends ObjectiveC.NSObject{
    /**
     * A Metal buffer that contains a list of vectors.
     */
    buffer: Metal.MTLBuffer
    /**
     * The number of vectors in the buffer.
     */
    count: Swift.Int
    /**
     * The type of vector data in the buffer.
     */
    format: Metal.MTLVertexFormat
    /**
     * The number of scalar components in each vector.
     */
    componentsPerVector: Swift.Int
    /**
     * The offset, in bytes, from the beginning of the buffer.
     */
    offset: Swift.Int
    /**
     * The length, in bytes, of the start of one vector in the buffer to the start of the next vector.
     */
    stride: Swift.Int
}