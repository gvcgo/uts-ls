import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that describe the status of a factorization. 
 */
export class SparseStatus_t{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.Int32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int32);
    rawValue: Swift.Int32
}