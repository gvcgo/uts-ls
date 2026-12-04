import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * The base class for optimization layers.
 */
export class MPSNNOptimizer extends MetalPerformanceShaders.MPSKernel{
    learningRate: Swift.Float
    gradientRescale: Swift.Float
    applyGradientClipping: Swift.Bool
    gradientClipMax: Swift.Float
    gradientClipMin: Swift.Float
    regularizationScale: Swift.Float
    regularizationType: MetalPerformanceShaders.MPSNNRegularizationType
    /**
     * @paramLabel _
     */
    setLearningRate(param1: Swift.Float): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    constructor();
}