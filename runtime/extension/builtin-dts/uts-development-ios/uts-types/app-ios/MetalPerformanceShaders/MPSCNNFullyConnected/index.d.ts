import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A fully connected convolution layer, also known as an inner product layer.
 */
export class MPSCNNFullyConnected extends MetalPerformanceShaders.MPSCNNConvolution{
    /**
     * Initializes a fully connected convolution layer.
     * @paramLabel device
     * @paramLabel weights
     */
    constructor(device: Metal.MTLDevice, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
    /**
     * Initializes a fully connected convolution layer.
     * @paramLabel device
     * @paramLabel convolutionDescriptor
     * @paramLabel kernelWeights
     * @paramLabel biasTerms
     * @paramLabel flags
     */
    constructor(device: Metal.MTLDevice, convolutionDescriptor: MetalPerformanceShaders.MPSCNNConvolutionDescriptor, kernelWeights: Swift.UnsafePointer<Swift.Float>, biasTerms: Swift.UnsafePointer<Swift.Float>, flags: MetalPerformanceShaders.MPSCNNConvolutionFlags);
    /**
     * Initializes a fully connected convolution layer.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a fully connected convolution layer.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a fully connected convolution layer.
     */
    constructor();
}