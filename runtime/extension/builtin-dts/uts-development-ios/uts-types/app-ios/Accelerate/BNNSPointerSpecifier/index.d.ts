import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that specify which pointer the BNNS get filter function returns.
 */
export class BNNSPointerSpecifier{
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