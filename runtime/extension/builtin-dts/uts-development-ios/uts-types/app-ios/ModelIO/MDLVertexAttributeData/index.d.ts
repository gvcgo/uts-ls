import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * An object that provides convenience access to vertex data for a specific vertex attribute of a mesh.
 */
export class MDLVertexAttributeData extends ObjectiveC.NSObject{
    map: ModelIO.MDLMeshBufferMap
    /**
     * The offset, in bytes, from the start of the data to where vertex attribute information begins.
     */
    dataStart: Swift.UnsafeMutableRawPointer
    /**
     * The stride, in bytes, between vertex information for consecutive vertices in the data.
     */
    stride: Swift.Int
    /**
     * The format of per-vertex data for the attribute.
     */
    format: ModelIO.MDLVertexFormat
    bufferSize: Swift.Int
    constructor();
}