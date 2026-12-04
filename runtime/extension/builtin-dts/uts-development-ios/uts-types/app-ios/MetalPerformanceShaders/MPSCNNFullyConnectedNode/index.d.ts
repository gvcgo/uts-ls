import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a fully connected convolution layer, also known as an inner product layer.
 */
export class MPSCNNFullyConnectedNode extends MetalPerformanceShaders.MPSCNNConvolutionNode{
    /**
     * @paramLabel source
     * @paramLabel weights
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
}