import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that describe pooling functions.
 */
export class BNNSPoolingFunction{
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
     * A function for pooling that computes the maximum of each element in the pooling kernel.
     */
    static max: Accelerate.BNNSPoolingFunction
    /**
     * A function for pooling that computes the average of each element in the pooling kernel.
     */
    static average: Accelerate.BNNSPoolingFunction
}