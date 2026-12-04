import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the fields of a stochastic gradient descent (SGD) with momentum optimizer.
 */
export class BNNSOptimizerSGDMomentumFields{
    /**
     * Returns a new SGD with momentum optimizer fields structure.
     */
    constructor();
    /**
     * Returns a new SGD with momentum optimizer fields structure.
     * @paramLabel learning_rate
     * @paramLabel momentum
     * @paramLabel gradient_scale
     * @paramLabel regularization_scale
     * @paramLabel clip_gradients
     * @paramLabel clip_gradients_min
     * @paramLabel clip_gradients_max
     * @paramLabel nesterov
     * @paramLabel regularization_func
     * @paramLabel sgd_momentum_variant
     */
    constructor(learning_rate: Swift.Float, momentum: Swift.Float, gradient_scale: Swift.Float, regularization_scale: Swift.Float, clip_gradients: Swift.Bool, clip_gradients_min: Swift.Float, clip_gradients_max: Swift.Float, nesterov: Swift.Bool, regularization_func: Accelerate.BNNSOptimizerRegularizationFunction, sgd_momentum_variant: Accelerate.BNNSOptimizerSGDMomentumVariant);
}