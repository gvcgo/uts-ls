import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A fully connected convolution layer with binary weights and optionally binarized input image.
 */
export class MPSCNNBinaryFullyConnected extends MetalPerformanceShaders.MPSCNNBinaryConvolution{
    /**
     * Initializes a fully connected convolution layer with binary weights.
     * @paramLabel device
     * @paramLabel convolutionData
     * @paramLabel scaleValue
     * @paramLabel type
     * @paramLabel flags
     */
    constructor(device: Metal.MTLDevice, convolutionData: MetalPerformanceShaders.MPSCNNConvolutionDataSource, scaleValue: Swift.Float, type: MetalPerformanceShaders.MPSCNNBinaryConvolutionType, flags: MetalPerformanceShaders.MPSCNNBinaryConvolutionFlags);
    /**
     * Initializes a fully connected convolution layer with binary weights.
     * @paramLabel device
     * @paramLabel convolutionData
     * @paramLabel outputBiasTerms
     * @paramLabel outputScaleTerms
     * @paramLabel inputBiasTerms
     * @paramLabel inputScaleTerms
     * @paramLabel type
     * @paramLabel flags
     */
    constructor(device: Metal.MTLDevice, convolutionData: MetalPerformanceShaders.MPSCNNConvolutionDataSource, outputBiasTerms: Swift.UnsafePointer<Swift.Float>, outputScaleTerms: Swift.UnsafePointer<Swift.Float>, inputBiasTerms: Swift.UnsafePointer<Swift.Float>, inputScaleTerms: Swift.UnsafePointer<Swift.Float>, type: MetalPerformanceShaders.MPSCNNBinaryConvolutionType, flags: MetalPerformanceShaders.MPSCNNBinaryConvolutionFlags);
    /**
     * Initializes a fully connected convolution layer with binary weights.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a fully connected convolution layer with binary weights.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a fully connected convolution layer with binary weights.
     */
    constructor();
}