import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A parametric softplus neuron filter.
 */
export class MPSCNNNeuronSoftPlus extends MetalPerformanceShaders.MPSCNNNeuron{
    /**
     * Initializes a parametric softplus neuron filter.
     * @paramLabel device
     * @paramLabel a
     * @paramLabel b
     */
    constructor(device: Metal.MTLDevice, a: Swift.Float, b: Swift.Float);
    /**
     * Initializes a parametric softplus neuron filter.
     * @paramLabel device
     * @paramLabel neuronDescriptor
     */
    constructor(device: Metal.MTLDevice, neuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * Initializes a parametric softplus neuron filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a parametric softplus neuron filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a parametric softplus neuron filter.
     */
    constructor();
}