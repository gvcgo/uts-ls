import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of an array. 
 */
export class MTLArrayType extends Metal.MTLType{
    /**
     * The data type of the array’s elements.
     */
    elementType: Metal.MTLDataType
    /**
     * The number of elements in the array.
     */
    arrayLength: Swift.Int
    /**
     * The stride between array elements, in bytes.
     */
    stride: Swift.Int
    /**
     * The stride, in bytes, between argument indices.
     */
    argumentIndexStride: Swift.Int
    /**
     * Provides a description of the underlying struct type when an array holds structs as its elements.
     */
    elementStructType(): Metal.MTLStructType;
    /**
     * Provides a description of the underlying type when an array holds other arrays as its elements.
     */
    element(): Metal.MTLArrayType;
    /**
     * Provides a description of the underlying texture type when an array holds textures as its elements.
     */
    elementTextureReferenceType(): Metal.MTLTextureReferenceType;
    /**
     * Provides a description of the underlying pointer type when an array holds pointers as its elements.
     */
    elementPointerType(): Metal.MTLPointerType;
    constructor();
}