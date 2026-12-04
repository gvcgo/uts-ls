import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of a pointer. 
 */
export class MTLPointerType extends Metal.MTLType{
    /**
     * The data type of the element data.
     */
    elementType: Metal.MTLDataType
    /**
     * The function’s read/write access to the element data.
     */
    access: Metal.MTLArgumentAccess
    /**
     * The required byte alignment in memory for the element data.
     */
    alignment: Swift.Int
    /**
     * The size, in bytes, of the element data.
     */
    dataSize: Swift.Int
    /**
     * A Boolean value that indicates whether the element is an argument buffer.
     */
    elementIsArgumentBuffer: Swift.Bool
    /**
     * Provides a description of the underlying struct when the pointer points to a struct.
     */
    elementStructType(): Metal.MTLStructType;
    /**
     * Provides a description of the underlying array when the pointer points to an array.
     */
    elementArrayType(): Metal.MTLArrayType;
    constructor();
}