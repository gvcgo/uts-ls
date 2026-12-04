import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSCNNConvolutionTransposeGradientNode extends MetalPerformanceShaders.MPSCNNConvolutionGradientNode{
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel convolutionTransposeGradientState
     * @paramLabel weights
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, convolutionTransposeGradientState: MetalPerformanceShaders.MPSCNNConvolutionTransposeGradientStateNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel convolutionGradientState
     * @paramLabel weights
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientStateNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
}