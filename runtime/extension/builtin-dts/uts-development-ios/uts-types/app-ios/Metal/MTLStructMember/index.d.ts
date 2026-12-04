import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that provides information about a field in a struct.
 */
export class MTLStructMember extends ObjectiveC.NSObject{
    /**
     * The name of the struct member.
     */
    name: Swift.String
    /**
     * The location of this member relative to the start of its struct, in bytes.
     */
    offset: Swift.Int
    /**
     * The data type of the struct member.
     */
    dataType: Metal.MTLDataType
    /**
     * Provides a description of the underlying struct when the struct member holds a struct.
     */
    structType(): Metal.MTLStructType;
    /**
     * Provides a description of the underlying array when the struct member holds an array.
     */
    arrayType(): Metal.MTLArrayType;
    /**
     * Provides a description of the underlying texture when the struct member holds a texture.
     */
    textureReferenceType(): Metal.MTLTextureReferenceType;
    /**
     * Provides a description of the underlying pointer when the struct member holds a pointer.
     */
    pointerType(): Metal.MTLPointerType;
    /**
     * The index in the argument table that corresponds to the struct member.
     */
    argumentIndex: Swift.Int
    constructor();
}