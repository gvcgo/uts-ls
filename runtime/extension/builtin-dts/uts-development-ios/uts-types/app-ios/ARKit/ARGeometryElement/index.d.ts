import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A container for index data, such as vertex indices of a face.
 */
export class ARGeometryElement extends ObjectiveC.NSObject{
    /**
     * A Metal buffer containing primitive data.
     */
    buffer: Metal.MTLBuffer
    /**
     * The number of primitives in the buffer.
     */
    count: Swift.Int
    /**
     * The number of bytes for each index.
     */
    bytesPerIndex: Swift.Int
    /**
     * The number of indices for each primitive.
     */
    indexCountPerPrimitive: Swift.Int
    /**
     * The geometry's type of data (triangle, or line).
     */
    primitiveType: ARKit.ARGeometryPrimitiveType
}