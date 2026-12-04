import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A configuration object you use to create an optimizer.
 */
export class MLCOptimizerDescriptor extends ObjectiveC.NSObject{
    /**
     * The learning rate.
     */
    learningRate: Swift.Float
    /**
     * The rescale value the optimizer applies to gradients during updates.
     */
    gradientRescale: Swift.Float
    /**
     * A Boolean that indicates whether you apply gradient clipping.
     */
    appliesGradientClipping: Swift.Bool
    /**
     * The maximum gradient value before the optimizer rescales the gradient, if you enabled gradient clipping.
     */
    gradientClipMax: Swift.Float
    /**
     * The minimum gradient value before the optimizer rescales the gradient, if you enabled gradient clipping.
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
    /**
     * Creates a descriptor with the learning rate, gradient rescale, clipping option and values, and regularization type and scale that you specify.
     * @paramLabel learningRate
     * @paramLabel gradientRescale
     * @paramLabel regularizationType
     * @paramLabel regularizationScale
     */
    constructor(learningRate: Swift.Float, gradientRescale: Swift.Float, regularizationType: MLCompute.MLCRegularizationType, regularizationScale: Swift.Float);
    /**
     * Creates a descriptor with the learning rate, gradient rescale, clipping option and values, and regularization type and scale that you specify.
     * @paramLabel learningRate
     * @paramLabel gradientRescale
     * @paramLabel appliesGradientClipping
     * @paramLabel gradientClipMax
     * @paramLabel gradientClipMin
     * @paramLabel regularizationType
     * @paramLabel regularizationScale
     */
    constructor(learningRate: Swift.Float, gradientRescale: Swift.Float, appliesGradientClipping: Swift.Bool, gradientClipMax: Swift.Float, gradientClipMin: Swift.Float, regularizationType: MLCompute.MLCRegularizationType, regularizationScale: Swift.Float);
    /**
     * Creates a descriptor with the learning rate, gradient rescale, clipping option and values, and regularization type and scale that you specify.
     * @paramLabel learningRate
     * @paramLabel gradientRescale
     * @paramLabel appliesGradientClipping
     * @paramLabel gradientClippingType
     * @paramLabel gradientClipMax
     * @paramLabel gradientClipMin
     * @paramLabel maximumClippingNorm
     * @paramLabel customGlobalNorm
     * @paramLabel regularizationType
     * @paramLabel regularizationScale
     */
    constructor(learningRate: Swift.Float, gradientRescale: Swift.Float, appliesGradientClipping: Swift.Bool, gradientClippingType: MLCompute.MLCGradientClippingType, gradientClipMax: Swift.Float, gradientClipMin: Swift.Float, maximumClippingNorm: Swift.Float, customGlobalNorm: Swift.Float, regularizationType: MLCompute.MLCRegularizationType, regularizationScale: Swift.Float);
    /**
     * Creates a descriptor with the learning rate, gradient rescale, clipping option and values, and regularization type and scale that you specify.
     */
    constructor();
}