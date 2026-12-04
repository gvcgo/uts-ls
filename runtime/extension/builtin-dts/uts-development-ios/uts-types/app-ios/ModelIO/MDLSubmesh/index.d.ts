import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A container for index buffer data and material information to be used in rendering all or part of a 3D object. 
 */
export class MDLSubmesh extends ObjectiveC.NSObject{
    /**
     * Initializes a submesh by copying or converting another submesh.
     * @paramLabel name
     * @paramLabel indexBuffer
     * @paramLabel indexCount
     * @paramLabel indexType
     * @paramLabel geometryType
     * @paramLabel material
     */
    constructor(name: Swift.String, indexBuffer: ModelIO.MDLMeshBuffer, indexCount: Swift.Int, indexType: ModelIO.MDLIndexBitDepth, geometryType: ModelIO.MDLGeometryType, material: ModelIO.MDLMaterial);
    /**
     * Initializes a submesh by copying or converting another submesh.
     * @paramLabel indexBuffer
     * @paramLabel indexCount
     * @paramLabel indexType
     * @paramLabel geometryType
     * @paramLabel material
     */
    constructor(indexBuffer: ModelIO.MDLMeshBuffer, indexCount: Swift.Int, indexType: ModelIO.MDLIndexBitDepth, geometryType: ModelIO.MDLGeometryType, material: ModelIO.MDLMaterial);
    /**
     * Initializes a submesh by copying or converting another submesh.
     * @paramLabel name
     * @paramLabel indexBuffer
     * @paramLabel indexCount
     * @paramLabel indexType
     * @paramLabel geometryType
     * @paramLabel material
     * @paramLabel topology
     */
    constructor(name: Swift.String, indexBuffer: ModelIO.MDLMeshBuffer, indexCount: Swift.Int, indexType: ModelIO.MDLIndexBitDepth, geometryType: ModelIO.MDLGeometryType, material: ModelIO.MDLMaterial, topology: ModelIO.MDLSubmeshTopology);
    /**
     * Initializes a submesh by copying or converting another submesh.
     * @paramLabel mdlSubmesh
     * @paramLabel indexType
     * @paramLabel geometryType
     */
    constructor(mdlSubmesh: ModelIO.MDLSubmesh, indexType: ModelIO.MDLIndexBitDepth, geometryType: ModelIO.MDLGeometryType);
    /**
     * An object that provides index data for the submesh.
     */
    indexBuffer: ModelIO.MDLMeshBuffer
    /**
     * @paramLabel asIndexType
     */
    indexBuffer(asIndexType: ModelIO.MDLIndexBitDepth): ModelIO.MDLMeshBuffer;
    /**
     * The number of indices in the submesh’s index buffer.
     */
    indexCount: Swift.Int
    /**
     * The data type for each element in the submesh’s index buffer.
     */
    indexType: ModelIO.MDLIndexBitDepth
    /**
     * The type of geometric primitives described by the submesh’s index buffer.
     */
    geometryType: ModelIO.MDLGeometryType
    /**
     * An object that describes the intended surface appearance of the submesh for rendering.
     */
    material: ModelIO.MDLMaterial
    /**
     * A description of how the non-uniform layout of the submesh’s index buffer defines the shape of the mesh.
     */
    topology: ModelIO.MDLSubmeshTopology
    /**
     * A descriptive name for the submesh.
     */
    name: Swift.String
    /**
     * Initializes a submesh by copying or converting another submesh.
     */
    constructor();
}