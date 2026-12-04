import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as ModelIO from 'ModelIO';
import * as MetalKit from 'MetalKit';

/**
 * A container for the vertex data of a Model I/O mesh, suitable for use in a Metal app.
 */
export class MTKMesh extends ObjectiveC.NSObject{
    /**
     * Initializes a MetalKit mesh and its submeshes from a Model I/O mesh.
     * @paramLabel mesh
     * @paramLabel device
     */
    constructor(mesh: ModelIO.MDLMesh, device: Metal.MTLDevice);
    /**
     * An array of buffers in which mesh vertex data resides.
     */
    vertexBuffers: MetalKit.MTKMeshBuffer[]
    /**
     * A Model I/O vertex descriptor specifying the data layout in the vertex buffers.
     */
    vertexDescriptor: ModelIO.MDLVertexDescriptor
    /**
     * An array of submeshes containing index buffers referencing the mesh vertices.
     */
    submeshes: MetalKit.MTKSubmesh[]
    /**
     * The number of vertices in the vertex buffers.
     */
    vertexCount: Swift.Int
    /**
     * The name of the mesh.
     */
    name: Swift.String
    /**
     * @paramLabel asset
     * @paramLabel device
     */
    static newMeshes(asset: ModelIO.MDLAsset, device: Metal.MTLDevice): [ModelIO.MDLMesh[], MetalKit.MTKMesh[]];
}