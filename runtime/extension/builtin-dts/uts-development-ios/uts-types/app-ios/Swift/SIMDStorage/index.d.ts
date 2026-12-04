import * as Swift from 'Swift';

export interface SIMDStorage<Self.Scalar>{
    /**
     * The number of scalars, or elements, in the vector.
     */
    scalarCount: Swift.Int
    /**
     * Creates a vector with zero in all lanes.
     */
    constructor<SIMDStorage>();
    /**
     * The number of scalars, or elements, in the vector.
     */
}

export namespace SIMDStorage{
    export var scalarCount: Swift.Int
}