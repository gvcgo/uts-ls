import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An exponential neuron filter.
 */
export class MPSCNNNeuronExponential extends MetalPerformanceShaders.MPSCNNNeuron{
    /**
     * @paramLabel device
     * @paramLabel a
     * @paramLabel b
     * @paramLabel c
     */
    constructor(device: Metal.MTLDevice, a: Swift.Float, b: Swift.Float, c: Swift.Float);
    /**
     * @paramLabel device
     * @paramLabel neuronDescriptor
     */
    constructor(device: Metal.MTLDevice, neuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}