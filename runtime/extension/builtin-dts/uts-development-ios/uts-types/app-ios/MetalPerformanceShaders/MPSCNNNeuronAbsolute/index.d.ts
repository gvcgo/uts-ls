import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An absolute neuron filter.
 */
export class MPSCNNNeuronAbsolute extends MetalPerformanceShaders.MPSCNNNeuron{
    /**
     * Initializes an absolute neuron filter.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Initializes an absolute neuron filter.
     * @paramLabel device
     * @paramLabel neuronDescriptor
     */
    constructor(device: Metal.MTLDevice, neuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * Initializes an absolute neuron filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes an absolute neuron filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes an absolute neuron filter.
     */
    constructor();
}