import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that describe random number generation methods.
 */
export class BNNSRandomGeneratorMethod{
    /**
     * Creates a new instance with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * Creates a new instance with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    /**
     * The corresponding value of the raw type.
     */
    rawValue: Swift.UInt32
}