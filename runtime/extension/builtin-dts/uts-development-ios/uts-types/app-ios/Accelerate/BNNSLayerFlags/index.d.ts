import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Options that control the behavior of a long short-term memory (LSTM) layer.
 */
export class BNNSLayerFlags{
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