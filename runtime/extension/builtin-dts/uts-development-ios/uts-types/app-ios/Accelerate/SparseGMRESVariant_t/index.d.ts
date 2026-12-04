import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Defines the exact variant of GMRES to implement
 */
export class SparseGMRESVariant_t{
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