import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a gradient instance normalization kernel.
 */
export class MPSCNNInstanceNormalizationGradientNode extends MetalPerformanceShaders.MPSNNGradientFilterNode{
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel gradientState
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNGradientStateNode);
}