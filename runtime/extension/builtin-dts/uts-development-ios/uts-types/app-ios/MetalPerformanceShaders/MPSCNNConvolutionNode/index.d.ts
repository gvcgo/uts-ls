import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a convolution kernel.
 */
export class MPSCNNConvolutionNode extends MetalPerformanceShaders.MPSNNFilterNode{
    trainingStyle: MetalPerformanceShaders.MPSNNTrainingStyle
    accumulatorPrecision: MetalPerformanceShaders.MPSNNConvolutionAccumulatorPrecisionOption
    /**
     * @paramLabel source
     * @paramLabel weights
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
    convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientStateNode
}