import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a gradient local-contrast normalization kernel.
 */
export class MPSCNNLocalContrastNormalizationGradientNode extends MetalPerformanceShaders.MPSNNGradientFilterNode{
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel gradientState
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNGradientStateNode, kernelWidth: Swift.Int, kernelHeight: Swift.Int);
    alpha: Swift.Float
    beta: Swift.Float
    delta: Swift.Float
    p0: Swift.Float
    pm: Swift.Float
    ps: Swift.Float
    kernelWidth: Swift.Int
    kernelHeight: Swift.Int
}