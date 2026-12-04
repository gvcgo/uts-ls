import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a parametric softplus neuron filter.
 */
export class MPSCNNNeuronSoftPlusNode extends MetalPerformanceShaders.MPSCNNNeuronNode{
    /**
     * @paramLabel source
     * @paramLabel a
     * @paramLabel b
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, a: Swift.Float, b: Swift.Float);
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