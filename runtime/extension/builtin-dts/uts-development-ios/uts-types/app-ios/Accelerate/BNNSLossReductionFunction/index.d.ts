import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that describe reduction functions used by a loss layer.
 */
export class BNNSLossReductionFunction{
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