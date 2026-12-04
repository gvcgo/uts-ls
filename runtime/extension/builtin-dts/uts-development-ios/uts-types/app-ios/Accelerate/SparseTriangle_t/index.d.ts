import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that defines which triangle a symmetric matrix stores, or whether a triangular matrix is upper or lower.
 */
export class SparseTriangle_t{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UInt8);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
}