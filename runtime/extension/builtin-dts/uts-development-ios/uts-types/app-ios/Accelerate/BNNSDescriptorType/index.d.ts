import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that describe the input and output types of an arithmetic operation.
 */
export class BNNSDescriptorType{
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