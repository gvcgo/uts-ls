import * as CoreML from 'CoreML';

/**
 * A type that associates a scalar with a shaped array.
 */
export interface MLShapedArrayScalar{
    /**
     * The shaped array’s scalar type as a multiarray data type.
     */
}

export namespace MLShapedArrayScalar{
    export var multiArrayDataType: CoreML.MLMultiArrayDataType
}