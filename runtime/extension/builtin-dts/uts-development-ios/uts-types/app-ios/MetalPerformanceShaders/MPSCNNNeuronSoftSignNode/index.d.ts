import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a softsign neuron filter.
 */
export class MPSCNNNeuronSoftSignNode extends MetalPerformanceShaders.MPSCNNNeuronNode{
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
    /**
     * @paramLabel source
     * @paramLabel descriptor
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, descriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
}