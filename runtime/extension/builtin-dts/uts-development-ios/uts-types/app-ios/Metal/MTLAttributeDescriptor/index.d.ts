import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that describes an argument's format and where its data is in memory.
 */
export class MTLAttributeDescriptor extends ObjectiveC.NSObject{
    /**
     * The format of the attribute's data.
     */
    format: Metal.MTLAttributeFormat
    /**
     * The offset of the data from the start of the buffer data.
     */
    offset: Swift.Int
    /**
     * The index in the argument table for the buffer that contains the data for the attribute.
     */
    bufferIndex: Swift.Int
    constructor();
}