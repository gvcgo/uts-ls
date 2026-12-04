import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that define the component filters of a fused layer.
 */
export class BNNSFilterType{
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