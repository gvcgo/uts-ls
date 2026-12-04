import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalKit from 'MetalKit';
import * as Metal from 'Metal';

/**
 * A container for the index data of a Model I/O submesh, suitable for use in a Metal app.
 */
export class MTKSubmesh extends ObjectiveC.NSObject{
    /**
     * The primitive type with which to draw the submesh object.
     */
    primitiveType: Metal.MTLPrimitiveType
    /**
     * The type of index data in the index buffer.
     */
    indexType: Metal.MTLIndexType
    /**
     * The index buffer used to render the submesh object.
     */
    indexBuffer: MetalKit.MTKMeshBuffer
    /**
     * The number of indices in the index buffer.
     */
    indexCount: Swift.Int
    /**
     * The parent mesh containing the vertex data of this submesh.
     */
    mesh: MetalKit.MTKMesh
    /**
     * The name of the submesh.
     */
    name: Swift.String
}