import * as Swift from 'Swift';

export namespace UInt32{
    /**
     * Storage for a vector of 64 integers.
     */
    export class SIMD64Storage{
        /**
         * The number of scalars, or elements, in a vector of this type.
         */
        scalarCount: Swift.Int
        /**
         * Creates a vector with zero in all lanes.
         */
        constructor();
    }
}