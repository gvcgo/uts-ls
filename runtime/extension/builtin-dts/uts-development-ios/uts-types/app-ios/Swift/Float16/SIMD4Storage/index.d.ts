import * as Swift from 'Swift';

export namespace Float16{
    /**
     * Storage for a vector of four floating-point values.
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