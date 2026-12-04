import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A softsign neuron filter.
 */
export class MPSCNNNeuronSoftSign extends MetalPerformanceShaders.MPSCNNNeuron{
    /**
     * Initializes a softsign neuron filter.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Initializes a softsign neuron filter.
     * @paramLabel device
     * @paramLabel neuronDescriptor
     */
    constructor(device: Metal.MTLDevice, neuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * Initializes a softsign neuron filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a softsign neuron filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a softsign neuron filter.
     */
    constructor();
}