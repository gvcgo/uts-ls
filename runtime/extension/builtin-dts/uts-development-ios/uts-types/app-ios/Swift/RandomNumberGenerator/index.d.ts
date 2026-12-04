import * as Swift from 'Swift';

export interface RandomNumberGenerator{
    /**
     * Returns a value from a uniform, independent distribution of binary data.
     */
    next<RandomNumberGenerator>(): Swift.UInt64;
    /**
     * Returns a value from a uniform, independent distribution of binary data.
     */
    next<RandomNumberGenerator, T>(): T;
    /**
     * Returns a value from a uniform, independent distribution of binary data.
     * @paramLabel upperBound
     */
    next<RandomNumberGenerator, T>(upperBound: T): T;
}