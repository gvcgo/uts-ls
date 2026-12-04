import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * The virtual base class for MPS CNN neuron nodes.
 */
export class MPSCNNNeuronNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel source
     * @paramLabel descriptor
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, descriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    a: Swift.Float
    b: Swift.Float
    c: Swift.Float
}