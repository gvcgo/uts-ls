import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A parametric ReLU (Rectified Linear Unit) neuron filter.
 */
export class MPSCNNNeuronPReLU extends MetalPerformanceShaders.MPSCNNNeuron{
    /**
     * @paramLabel device
     * @paramLabel a
     * @paramLabel count
     */
    constructor(device: Metal.MTLDevice, a: Swift.UnsafePointer<Swift.Float>, count: Swift.Int);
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