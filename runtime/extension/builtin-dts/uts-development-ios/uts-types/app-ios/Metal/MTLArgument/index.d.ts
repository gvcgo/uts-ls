import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * Information about an argument of a graphics or compute function.
 */
export class MTLArgument extends ObjectiveC.NSObject{
    /**
     * The name of the argument.
     */
    name: Swift.String
    /**
     * The argument’s resource type.
     */
    type: Metal.MTLArgumentType
    /**
     * The argument's read and/or write access.
     */
    access: Metal.MTLArgumentAccess
    /**
     * The index in the argument table that corresponds to the function argument.
     */
    index: Swift.Int
    /**
     * A Boolean that indicates whether the compiled function uses the argument.
     */
    isActive: Swift.Bool
    /**
     * The required byte alignment in memory for the buffer data.
     */
    bufferAlignment: Swift.Int
    /**
     * The size, in bytes, of the buffer data.
     */
    bufferDataSize: Swift.Int
    /**
     * The data type of the buffer data.
     */
    bufferDataType: Metal.MTLDataType
    /**
     * A description of the structure data of a buffer argument.
     */
    bufferStructType: Metal.MTLStructType
    /**
     * A description of the pointer to a buffer argument.
     */
    bufferPointerType: Metal.MTLPointerType
    /**
     * The required byte alignment in memory for the threadgroup data.
     */
    threadgroupMemoryAlignment: Swift.Int
    /**
     * The size, in bytes, of the threadgroup data.
     */
    threadgroupMemoryDataSize: Swift.Int
    /**
     * The texture type of a texture argument.
     */
    textureType: Metal.MTLTextureType
    /**
     * The data type of a texture argument.
     */
    textureDataType: Metal.MTLDataType
    /**
     * A Boolean value that indicates whether the texture is a depth texture.
     */
    isDepthTexture: Swift.Bool
    /**
     * The number of elements, if the argument is an array.
     */
    arrayLength: Swift.Int
    constructor();
}