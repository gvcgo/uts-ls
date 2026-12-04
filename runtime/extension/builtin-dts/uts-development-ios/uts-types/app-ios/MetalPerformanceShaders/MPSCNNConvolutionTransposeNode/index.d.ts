import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a transposed convolution.
 */
export class MPSCNNConvolutionTransposeNode extends MetalPerformanceShaders.MPSCNNConvolutionNode{
    /**
     * @paramLabel source
     * @paramLabel convolutionGradientState
     * @paramLabel weights
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientStateNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
    /**
     * @paramLabel source
     * @paramLabel weights
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
}