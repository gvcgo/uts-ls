import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of an exponential neuron filter.
 */
export class MPSCNNNeuronExponentialNode extends MetalPerformanceShaders.MPSCNNNeuronNode{
    /**
     * @paramLabel source
     * @paramLabel a
     * @paramLabel b
     * @paramLabel c
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, a: Swift.Float, b: Swift.Float, c: Swift.Float);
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