import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A sigmoid neuron filter.
 */
export class MPSCNNNeuronSigmoid extends MetalPerformanceShaders.MPSCNNNeuron{
    /**
     * Initializes a sigmoid neuron filter.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Initializes a sigmoid neuron filter.
     * @paramLabel device
     * @paramLabel neuronDescriptor
     */
    constructor(device: Metal.MTLDevice, neuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * Initializes a sigmoid neuron filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a sigmoid neuron filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a sigmoid neuron filter.
     */
    constructor();
}