import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a gradient exponential neuron filter.
 */
export class MPSCNNNeuronGradientNode extends MetalPerformanceShaders.MPSNNGradientFilterNode{
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel gradientState
     * @paramLabel descriptor
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNGradientStateNode, descriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    descriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor
}