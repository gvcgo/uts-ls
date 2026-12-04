import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * The base class for all framework optimizers.
 */
export class MLCOptimizer extends ObjectiveC.NSObject{
    /**
     * The learning rate.
     */
    learningRate: Swift.Float
    /**
     * The rescale value the optimizer applies to gradients during updates.
     */
    gradientRescale: Swift.Float
    /**
     * A Boolean value that indicates whether you apply gradient clipping.
     */
    appliesGradientClipping: Swift.Bool
    /**
     * The maximum gradient value before the optimizer rescales the gradient, if you enable gradient clipping.
     */
    gradientClipMax: Swift.Float
    /**
     * The minimum gradient value before the optimizer rescales the gradient, if you enable gradient clipping.
     */
    gradientClipMin: Swift.Float
    /**
     * The regularization scale.
     */
    regularizationScale: Swift.Float
    /**
     * The regularization type.
     */
    regularizationType: MLCompute.MLCRegularizationType
    /**
     * The type of clipping the system applies to the gradient.
     */
    gradientClippingType: MLCompute.MLCGradientClippingType
    /**
     * The maximum clipping value.
     */
    maximumClippingNorm: Swift.Float
    /**
     * A custom norm the system uses in place of the global norm.
     */
    customGlobalNorm: Swift.Float
}