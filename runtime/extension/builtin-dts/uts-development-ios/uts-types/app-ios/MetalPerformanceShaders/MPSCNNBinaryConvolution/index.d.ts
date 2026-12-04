import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A convolution kernel with binary weights and an input image using binary approximations.
 */
export class MPSCNNBinaryConvolution extends MetalPerformanceShaders.MPSCNNKernel{
    inputFeatureChannels: Swift.Int
    outputFeatureChannels: Swift.Int
    /**
     * Initializes a binary convolution kernel.
     * @paramLabel device
     * @paramLabel convolutionData
     * @paramLabel scaleValue
     * @paramLabel type
     * @paramLabel flags
     */
    constructor(device: Metal.MTLDevice, convolutionData: MetalPerformanceShaders.MPSCNNConvolutionDataSource, scaleValue: Swift.Float, type: MetalPerformanceShaders.MPSCNNBinaryConvolutionType, flags: MetalPerformanceShaders.MPSCNNBinaryConvolutionFlags);
    /**
     * Initializes a binary convolution kernel.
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
     * Initializes a binary convolution kernel.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a binary convolution kernel.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a binary convolution kernel.
     */
    constructor();
}