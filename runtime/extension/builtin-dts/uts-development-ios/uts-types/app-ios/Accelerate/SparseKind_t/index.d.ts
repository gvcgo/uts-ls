import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that defines whether the matrix is ordinary, symmetric, or triangular.
 */
export class SparseKind_t{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
}