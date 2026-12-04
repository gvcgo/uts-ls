import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * An object that specifies properties used by an optimizer kernel.
 */
export class MPSNNOptimizerDescriptor extends ObjectiveC.NSObject{
    learningRate: Swift.Float
    gradientRescale: Swift.Float
    applyGradientClipping: Swift.Bool
    gradientClipMax: Swift.Float
    gradientClipMin: Swift.Float
    regularizationScale: Swift.Float
    regularizationType: MetalPerformanceShaders.MPSNNRegularizationType
    /**
     * @paramLabel learningRate
     * @paramLabel gradientRescale
     * @paramLabel regularizationType
     * @paramLabel regularizationScale
     */
    constructor(learningRate: Swift.Float, gradientRescale: Swift.Float, regularizationType: MetalPerformanceShaders.MPSNNRegularizationType, regularizationScale: Swift.Float);
    /**
     * @paramLabel learningRate
     * @paramLabel gradientRescale
     * @paramLabel applyGradientClipping
     * @paramLabel gradientClipMax
     * @paramLabel gradientClipMin
     * @paramLabel regularizationType
     * @paramLabel regularizationScale
     */
    constructor(learningRate: Swift.Float, gradientRescale: Swift.Float, applyGradientClipping: Swift.Bool, gradientClipMax: Swift.Float, gradientClipMin: Swift.Float, regularizationType: MetalPerformanceShaders.MPSNNRegularizationType, regularizationScale: Swift.Float);
    constructor();
}