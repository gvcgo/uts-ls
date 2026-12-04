import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A description of how a submesh's index buffer data is arranged and how that arrangement should be used to produce the submesh's intended 3D shape. 
 */
export class MDLSubmeshTopology extends ObjectiveC.NSObject{
    /**
     * @paramLabel submesh
     */
    constructor(submesh: ModelIO.MDLSubmesh);
    /**
     * A buffer identifying the faces in the submesh and the number of vertices in each.
     */
    faceTopology: ModelIO.MDLMeshBuffer
    /**
     * The number of faces in the submesh’s face topology buffer.
     */
    faceCount: Swift.Int
    /**
     * A buffer containing vertex indices to be treated as creases during surface subdivision. 
     */
    vertexCreaseIndices: ModelIO.MDLMeshBuffer
    /**
     * A buffer containing sharpness values to be applied to points during surface subdivision.
     */
    vertexCreases: ModelIO.MDLMeshBuffer
    /**
     * The number of entries in the vertex creases buffers.
     */
    vertexCreaseCount: Swift.Int
    /**
     * A buffer containing vertex indices that describe edges to be treated as creases during surface subdivision. 
     */
    edgeCreaseIndices: ModelIO.MDLMeshBuffer
    /**
     * A buffer containing sharpness values to be applied to edges during surface subdivision.
     */
    edgeCreases: ModelIO.MDLMeshBuffer
    /**
     * The number of entries in the edge creases buffers.
     */
    edgeCreaseCount: Swift.Int
    /**
     * An index buffer identifying faces to be treated as holes in the mesh during surface subdivision.
     */
    holes: ModelIO.MDLMeshBuffer
    /**
     * The number of entries in the holes buffer.
     */
    holeCount: Swift.Int
    constructor();
}