import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the fields of a root mean square propagation (RMSProp) optimizer.
 */
export class BNNSOptimizerRMSPropFields{
    /**
     * Returns a new RMSProp optimizer fields structure.
     */
    constructor();
    /**
     * Returns a new RMSProp optimizer fields structure.
     * @paramLabel learning_rate
     * @paramLabel alpha
     * @paramLabel epsilon
     * @paramLabel centered
     * @paramLabel momentum
     * @paramLabel gradient_scale
     * @paramLabel regularization_scale
     * @paramLabel clip_gradients
     * @paramLabel clip_gradients_min
     * @paramLabel clip_gradients_max
     * @paramLabel regularization_func
     */
    constructor(learning_rate: Swift.Float, alpha: Swift.Float, epsilon: Swift.Float, centered: Swift.Bool, momentum: Swift.Float, gradient_scale: Swift.Float, regularization_scale: Swift.Float, clip_gradients: Swift.Bool, clip_gradients_min: Swift.Float, clip_gradients_max: Swift.Float, regularization_func: Accelerate.BNNSOptimizerRegularizationFunction);
}