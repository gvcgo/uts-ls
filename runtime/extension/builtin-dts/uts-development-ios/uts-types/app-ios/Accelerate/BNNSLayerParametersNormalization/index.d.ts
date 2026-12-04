import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of a normalization layer.
 */
export class BNNSLayerParametersNormalization{
    /**
     * Returns a new normalization layer parameters structure.
     */
    constructor();
    /**
     * Returns a new normalization layer parameters structure.
     * @paramLabel i_desc
     * @paramLabel o_desc
     * @paramLabel beta_desc
     * @paramLabel gamma_desc
     * @paramLabel moving_mean_desc
     * @paramLabel moving_variance_desc
     * @paramLabel momentum
     * @paramLabel epsilon
     * @paramLabel activation
     * @paramLabel num_groups
     * @paramLabel normalization_axis
     */
    constructor(i_desc: Accelerate.BNNSNDArrayDescriptor, o_desc: Accelerate.BNNSNDArrayDescriptor, beta_desc: Accelerate.BNNSNDArrayDescriptor, gamma_desc: Accelerate.BNNSNDArrayDescriptor, moving_mean_desc: Accelerate.BNNSNDArrayDescriptor, moving_variance_desc: Accelerate.BNNSNDArrayDescriptor, momentum: Swift.Float, epsilon: Swift.Float, activation: Accelerate.BNNSActivation, num_groups: Swift.Int, normalization_axis: Swift.Int);
}