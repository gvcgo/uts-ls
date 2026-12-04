import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a gradient convolution kernel.
 */
export class MPSCNNConvolutionGradientNode extends MetalPerformanceShaders.MPSNNGradientFilterNode{
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel convolutionGradientState
     * @paramLabel weights
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientStateNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
}