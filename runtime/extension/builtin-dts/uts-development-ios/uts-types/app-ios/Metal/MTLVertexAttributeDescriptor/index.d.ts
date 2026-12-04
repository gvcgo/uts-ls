import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that determines how to store attribute data in memory and map it to the arguments of a vertex function.
 */
export class MTLVertexAttributeDescriptor extends ObjectiveC.NSObject{
    /**
     * The format of the vertex attribute.
     */
    format: Metal.MTLVertexFormat
    /**
     * The location of an attribute in vertex data, determined by the byte offset from the start of the vertex data. 
     */
    offset: Swift.Int
    /**
     * The index in the argument table for the associated vertex buffer.
     */
    bufferIndex: Swift.Int
    constructor();
}