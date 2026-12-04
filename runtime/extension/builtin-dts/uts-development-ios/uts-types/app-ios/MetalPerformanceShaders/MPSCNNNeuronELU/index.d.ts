import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A parametric ELU neuron filter.
 */
export class MPSCNNNeuronELU extends MetalPerformanceShaders.MPSCNNNeuron{
    /**
     * Initializes a parametric ELU neuron filter.
     * @paramLabel device
     * @paramLabel a
     */
    constructor(device: Metal.MTLDevice, a: Swift.Float);
    /**
     * Initializes a parametric ELU neuron filter.
     * @paramLabel device
     * @paramLabel neuronDescriptor
     */
    constructor(device: Metal.MTLDevice, neuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * Initializes a parametric ELU neuron filter.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a parametric ELU neuron filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a parametric ELU neuron filter.
     */
    constructor();
}