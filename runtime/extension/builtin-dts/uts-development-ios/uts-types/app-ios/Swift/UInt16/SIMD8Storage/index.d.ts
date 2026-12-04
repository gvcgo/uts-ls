import * as Swift from 'Swift';

export namespace UInt16{
    /**
     * Storage for a vector of eight integers.
     */
    export class SIMD8Storage{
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