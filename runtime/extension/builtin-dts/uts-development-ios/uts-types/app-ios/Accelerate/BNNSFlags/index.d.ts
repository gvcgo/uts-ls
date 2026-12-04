import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Options that control the behavior of a filter parameter.
 */
export class BNNSFlags{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * A flag that instructs the filter to use pointers to data you provide at creation time. 
     */
    static useClientPointer: Accelerate.BNNSFlags
}