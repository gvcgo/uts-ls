export * from "./__Unnamed_union_options"

import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * The base type for all iterative methods.
 */
export class SparseIterativeMethod{
    /**
     * Returns a new iterative method structure.
     */
    constructor();
    /**
     * Returns a new iterative method structure.
     * @paramLabel method
     * @paramLabel options
     */
    constructor(method: Swift.Int32, options: Accelerate.SparseIterativeMethod.__Unnamed_union_options);
}