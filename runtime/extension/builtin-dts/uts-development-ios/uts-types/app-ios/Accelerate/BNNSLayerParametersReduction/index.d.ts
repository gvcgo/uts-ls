import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A set of parameters that define a reduction layer.
 */
export class BNNSLayerParametersReduction{
    /**
     * Returns a structure containing the parameters of a reduction layer.
     */
    constructor();
    /**
     * Returns a structure containing the parameters of a reduction layer.
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel w_desc
     * @paramLabel reduce_func
     * @paramLabel epsilon
     */
    constructor(i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, w_desc: Accelerate.BNNSNDArrayDescriptor, reduce_func: Accelerate.BNNSReduceFunction, epsilon: Swift.Float);
}