import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a parametric ELU neuron filter.
 */
export class MPSCNNNeuronELUNode extends MetalPerformanceShaders.MPSCNNNeuronNode{
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
    /**
     * @paramLabel source
     * @paramLabel a
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, a: Swift.Float);
    /**
     * @paramLabel source
     * @paramLabel descriptor
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, descriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
}