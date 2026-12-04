import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation a PReLU neuron filter.
 */
export class MPSCNNNeuronPReLUNode extends MetalPerformanceShaders.MPSCNNNeuronNode{
    /**
     * @paramLabel source
     * @paramLabel aData
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, aData: Foundation.Data);
    /**
     * @paramLabel source
     * @paramLabel descriptor
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, descriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
}