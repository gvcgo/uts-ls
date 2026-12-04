import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';
import * as GLKit from 'GLKit';

export class GLKMesh extends ObjectiveC.NSObject{
    /**
     * @paramLabel mesh
     */
    constructor(mesh: ModelIO.MDLMesh);
    /**
     * @paramLabel from
     * @paramLabel sourceMeshes
     */
    static newMeshes(from: ModelIO.MDLAsset, sourceMeshes: Swift.AutoreleasingUnsafeMutablePointer): GLKit.GLKMesh[];
    vertexCount: Swift.Int
    vertexBuffers: GLKit.GLKMeshBuffer[]
    vertexDescriptor: ModelIO.MDLVertexDescriptor
    submeshes: GLKit.GLKSubmesh[]
    name: Swift.String
}