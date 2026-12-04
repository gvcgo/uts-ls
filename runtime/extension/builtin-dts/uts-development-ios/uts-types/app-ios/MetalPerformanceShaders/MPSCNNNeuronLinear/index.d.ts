import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A linear neuron filter.
 */
export class MPSCNNNeuronLinear extends MetalPerformanceShaders.MPSCNNNeuron{
    /**
     * Initializes a linear neuron filter.
     * @paramLabel device
     * @paramLabel a
     * @paramLabel b
     */
    constructor(device: Metal.MTLDevice, a: Swift.Float, b: Swift.Float);
    /**
     * Initializes a linear neuron filter.
     * @paramLabel device
     * @paramLabel neuronDescriptor
     */
    constructor(device: Metal.MTLDevice, neuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * Initializes a linear neuron filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a linear neuron filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a linear neuron filter.
     */
    constructor();
}