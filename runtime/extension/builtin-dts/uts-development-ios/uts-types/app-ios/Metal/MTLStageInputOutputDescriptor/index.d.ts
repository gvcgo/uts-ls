import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that describes the input and output data of a function. 
 */
export class MTLStageInputOutputDescriptor extends ObjectiveC.NSObject{
    /**
     * An array that describes how data is fetched for the function.
     */
    layouts: Metal.MTLBufferLayoutDescriptorArray
    /**
     * An array that describes where and how to fetch data for the function.
     */
    attributes: Metal.MTLAttributeDescriptorArray
    /**
     * The data type of the indices stored in the index buffer.
     */
    indexType: Metal.MTLIndexType
    /**
     * The location of the index buffer for a compute function using indexed thread addressing.
     */
    indexBufferIndex: Swift.Int
    /**
     * Resets the default state for the descriptor.
     */
    reset(): void;
    constructor();
}