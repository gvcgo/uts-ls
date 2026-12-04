import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a fully connected convolution layer with binary weights and optionally binarized input image.
 */
export class MPSCNNBinaryFullyConnectedNode extends MetalPerformanceShaders.MPSCNNBinaryConvolutionNode{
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