import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a convolution kernel with binary weights and an input image using binary approximations.
 */
export class MPSCNNBinaryConvolutionNode extends MetalPerformanceShaders.MPSCNNConvolutionNode{
    /**
     * @paramLabel source
     * @paramLabel weights
     * @paramLabel scaleValue
     * @paramLabel type
     * @paramLabel flags
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource, scaleValue: Swift.Float, type: MetalPerformanceShaders.MPSCNNBinaryConvolutionType, flags: MetalPerformanceShaders.MPSCNNBinaryConvolutionFlags);
    /**
     * @paramLabel source
     * @paramLabel weights
     * @paramLabel outputBiasTerms
     * @paramLabel outputScaleTerms
     * @paramLabel inputBiasTerms
     * @paramLabel inputScaleTerms
     * @paramLabel type
     * @paramLabel flags
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource, outputBiasTerms: Swift.UnsafePointer<Swift.Float>, outputScaleTerms: Swift.UnsafePointer<Swift.Float>, inputBiasTerms: Swift.UnsafePointer<Swift.Float>, inputScaleTerms: Swift.UnsafePointer<Swift.Float>, type: MetalPerformanceShaders.MPSCNNBinaryConvolutionType, flags: MetalPerformanceShaders.MPSCNNBinaryConvolutionFlags);
    /**
     * @paramLabel source
     * @paramLabel weights
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
}