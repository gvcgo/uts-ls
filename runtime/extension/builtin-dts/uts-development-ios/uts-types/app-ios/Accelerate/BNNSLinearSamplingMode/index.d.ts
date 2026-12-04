import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that specify how a crop-resize layer samples a grid.
 */
export class BNNSLinearSamplingMode{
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