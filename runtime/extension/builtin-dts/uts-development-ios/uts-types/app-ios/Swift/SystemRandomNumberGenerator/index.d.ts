import * as Swift from 'Swift';

/**
 * The system’s default source of random data.
 */
export class SystemRandomNumberGenerator{
    /**
     * Creates a new instance of the system’s default random number generator.
     */
    constructor();
    /**
     * Returns a value from a uniform, independent distribution of binary data.
     */
    next(): Swift.UInt64;
}