import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A representation of a gradient spatial normalization kernel.
 */
export class MPSCNNSpatialNormalizationGradientNode extends MetalPerformanceShaders.MPSNNGradientFilterNode{
    kernelWidth: Swift.Int
    kernelHeight: Swift.Int
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel gradientState
     * @paramLabel kernelSize
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNGradientStateNode, kernelSize: Swift.Int);
    alpha: Swift.Float
    beta: Swift.Float
    delta: Swift.Float
}