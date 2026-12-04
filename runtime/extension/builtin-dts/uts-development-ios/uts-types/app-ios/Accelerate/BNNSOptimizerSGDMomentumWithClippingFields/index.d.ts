import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the fields of a stochastic gradient descent (SGD) with momentum optimizer that optionally clips the gradient by value or by norm.
 */
export class BNNSOptimizerSGDMomentumWithClippingFields{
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
     * @paramLabel nesterov
     * @paramLabel regularization_func
     * @paramLabel sgd_momentum_variant
     * @paramLabel clipping_func
     * @paramLabel clip_gradients_min
     * @paramLabel clip_gradients_max
     * @paramLabel clip_gradients_max_norm
     * @paramLabel clip_gradients_use_norm
     */
    constructor(learning_rate: Swift.Float, momentum: Swift.Float, gradient_scale: Swift.Float, regularization_scale: Swift.Float, nesterov: Swift.Bool, regularization_func: Accelerate.BNNSOptimizerRegularizationFunction, sgd_momentum_variant: Accelerate.BNNSOptimizerSGDMomentumVariant, clipping_func: Accelerate.BNNSOptimizerClippingFunction, clip_gradients_min: Swift.Float, clip_gradients_max: Swift.Float, clip_gradients_max_norm: Swift.Float, clip_gradients_use_norm: Swift.Float);
}