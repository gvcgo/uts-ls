import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A gradient neuron filter.
 */
export class MPSCNNNeuronGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
    neuronType: MetalPerformanceShaders.MPSCNNNeuronType
    a: Swift.Float
    b: Swift.Float
    c: Swift.Float
    data: Foundation.Data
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