import * as Swift from 'Swift';

export namespace UInt32{
    /**
     * Storage for a vector of two integers.
     */
    export class SIMD2Storage{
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