import * as Swift from 'Swift';

export namespace UInt16{
    /**
     * Storage for a vector of four integers.
     */
    export class SIMD4Storage{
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