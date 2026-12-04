import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A representation of an argument within an argument buffer.
 */
export class MTLArgumentDescriptor extends ObjectiveC.NSObject{
    /**
     * The data type of the argument.
     */
    dataType: Metal.MTLDataType
    /**
     * The index ID of the argument.
     */
    index: Swift.Int
    /**
     * The length of an array argument.
     */
    arrayLength: Swift.Int
    /**
     * The access permissions of the argument.
     */
    access: Metal.MTLArgumentAccess
    /**
     * The texture type of a texture argument.
     */
    textureType: Metal.MTLTextureType
    /**
     * The alignment of the constant block.
     */
    constantBlockAlignment: Swift.Int
    constructor();
}