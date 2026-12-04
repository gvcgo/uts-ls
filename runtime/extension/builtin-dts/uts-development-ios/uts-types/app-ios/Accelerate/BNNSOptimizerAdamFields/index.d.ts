import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the fields of an Adam optimizer.
 */
export class BNNSOptimizerAdamFields{
    /**
     * Returns a new Adam optimizer fields structure.
     */
    constructor();
    /**
     * Returns a new Adam optimizer fields structure.
     * @paramLabel learning_rate
     * @paramLabel beta1
     * @paramLabel beta2
     * @paramLabel time_step
     * @paramLabel epsilon
     * @paramLabel gradient_scale
     * @paramLabel regularization_scale
     * @paramLabel clip_gradients
     * @paramLabel clip_gradients_min
     * @paramLabel clip_gradients_max
     * @paramLabel regularization_func
     */
    constructor(learning_rate: Swift.Float, beta1: Swift.Float, beta2: Swift.Float, time_step: Swift.Float, epsilon: Swift.Float, gradient_scale: Swift.Float, regularization_scale: Swift.Float, clip_gradients: Swift.Bool, clip_gradients_min: Swift.Float, clip_gradients_max: Swift.Float, regularization_func: Accelerate.BNNSOptimizerRegularizationFunction);
}