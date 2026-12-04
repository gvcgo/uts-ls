import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A set of parameters that define a broadcast matrix multiply layer.
 */
export class BNNSLayerParametersBroadcastMatMul{
    /**
     * Returns a new broadcast matrix multiply layer parameters structure.
     */
    constructor();
    /**
     * Returns a new broadcast matrix multiply layer parameters structure.
     * @paramLabel alpha
     * @paramLabel beta
     * @paramLabel transA
     * @paramLabel transB
     * @paramLabel quadratic
     * @paramLabel a_is_weights
     * @paramLabel b_is_weights
     * @paramLabel iA_desc
     * @paramLabel iB_desc
     * @paramLabel o_desc
     */
    constructor(alpha: Swift.Float, beta: Swift.Float, transA: Swift.Bool, transB: Swift.Bool, quadratic: Swift.Bool, a_is_weights: Swift.Bool, b_is_weights: Swift.Bool, iA_desc: Accelerate.BNNSNDArrayDescriptor, iB_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor);
}