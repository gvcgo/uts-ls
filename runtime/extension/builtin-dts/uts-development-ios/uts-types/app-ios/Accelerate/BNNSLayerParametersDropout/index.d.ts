import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a dropout layer.
 */
export class BNNSLayerParametersDropout{
    /**
     * Returns a new dropout layer parameters structure.
     */
    constructor();
    /**
     * Returns a new dropout layer parameters structure.
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel rate
     * @paramLabel seed
     * @paramLabel control
     */
    constructor(i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, rate: Swift.Float, seed: Swift.UInt32, control: Swift.UInt8);
}