import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A description of a convolution object that does subpixel upsampling and reshaping. 
 */
export class MPSCNNSubPixelConvolutionDescriptor extends MetalPerformanceShaders.MPSCNNConvolutionDescriptor{
    subPixelScaleFactor: Swift.Int
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel inputFeatureChannels
     * @paramLabel outputFeatureChannels
     * @paramLabel neuronFilter
     */
    constructor(kernelWidth: Swift.Int, kernelHeight: Swift.Int, inputFeatureChannels: Swift.Int, outputFeatureChannels: Swift.Int, neuronFilter: MetalPerformanceShaders.MPSCNNNeuron);
    /**
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel inputFeatureChannels
     * @paramLabel outputFeatureChannels
     */
    constructor(kernelWidth: Swift.Int, kernelHeight: Swift.Int, inputFeatureChannels: Swift.Int, outputFeatureChannels: Swift.Int);
    constructor();
}