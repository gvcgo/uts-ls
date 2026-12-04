import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A hard sigmoid neuron filter.
 */
export class MPSCNNNeuronHardSigmoid extends MetalPerformanceShaders.MPSCNNNeuron{
    /**
     * Initializes a hard sigmoid neuron filter.
     * @paramLabel device
     * @paramLabel a
     * @paramLabel b
     */
    constructor(device: Metal.MTLDevice, a: Swift.Float, b: Swift.Float);
    /**
     * Initializes a hard sigmoid neuron filter.
     * @paramLabel device
     * @paramLabel neuronDescriptor
     */
    constructor(device: Metal.MTLDevice, neuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * Initializes a hard sigmoid neuron filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a hard sigmoid neuron filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a hard sigmoid neuron filter.
     */
    constructor();
}