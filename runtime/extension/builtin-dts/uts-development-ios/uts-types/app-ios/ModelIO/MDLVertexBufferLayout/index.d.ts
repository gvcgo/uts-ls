import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A 
 object describes layout information for a vertex buffer in a 
 object. A collection of vertex layer objects, vertex attribute objects, and additional information forms a 
 object, which completely describes the layout of vertex buffers for a mesh.
 */
export class MDLVertexBufferLayout extends ObjectiveC.NSObject{
    /**
     * @paramLabel stride
     */
    constructor(stride: Swift.Int);
    /**
     * The stride, in bytes, between data for separate vertices in a vertex buffer.
     */
    stride: Swift.Int
    constructor();
}