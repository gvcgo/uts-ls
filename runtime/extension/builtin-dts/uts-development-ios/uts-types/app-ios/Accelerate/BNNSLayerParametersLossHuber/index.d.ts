import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a Huber loss layer.
 */
export class BNNSLayerParametersLossHuber{
    /**
     * Returns a new Huber loss layer parameters structure.
     */
    constructor();
    /**
     * Returns a new Huber loss layer parameters structure.
     * @paramLabel function
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel reduction
     * @paramLabel huber_delta
     */
    constructor(_function: Accelerate.BNNSLossFunction, i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, reduction: Accelerate.BNNSLossReductionFunction, huber_delta: Swift.Float);
}