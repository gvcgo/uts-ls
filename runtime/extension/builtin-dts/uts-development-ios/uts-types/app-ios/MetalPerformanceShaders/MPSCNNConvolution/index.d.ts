import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A convolution kernel that convolves the input image with a set of filters, with each producing one feature map in the output image.
 */
export class MPSCNNConvolution extends MetalPerformanceShaders.MPSCNNKernel{
    /**
     * The number of feature channels per pixel in the input image.
     */
    inputFeatureChannels: Swift.Int
    /**
     * The number of feature channels per pixel in the output image.
     */
    outputFeatureChannels: Swift.Int
    /**
     * The number of groups that the input and output channels are divided into.
     */
    groups: Swift.Int
    dataSource: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    subPixelScaleFactor: Swift.Int
    /**
     * The neuron filter to be applied as part of the convolution operation.
     */
    neuron: MetalPerformanceShaders.MPSCNNNeuron
    neuronType: MetalPerformanceShaders.MPSCNNNeuronType
    neuronParameterA: Swift.Float
    neuronParameterB: Swift.Float
    neuronParameterC: Swift.Float
    fusedNeuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor
    channelMultiplier: Swift.Int
    accumulatorPrecisionOption: MetalPerformanceShaders.MPSNNConvolutionAccumulatorPrecisionOption
    /**
     * Initializes a convolution kernel.
     * @paramLabel device
     * @paramLabel weights
     */
    constructor(device: Metal.MTLDevice, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
    /**
     * Initializes a convolution kernel.
     * @paramLabel device
     * @paramLabel convolutionDescriptor
     * @paramLabel kernelWeights
     * @paramLabel biasTerms
     * @paramLabel flags
     */
    constructor(device: Metal.MTLDevice, convolutionDescriptor: MetalPerformanceShaders.MPSCNNConvolutionDescriptor, kernelWeights: Swift.UnsafePointer<Swift.Float>, biasTerms: Swift.UnsafePointer<Swift.Float>, flags: MetalPerformanceShaders.MPSCNNConvolutionFlags);
    /**
     * Initializes a convolution kernel.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultState(sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNConvolutionGradientState;
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultStateBatch(sourceImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSCNNConvolutionGradientState[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultState(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNConvolutionGradientState;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultStateBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSCNNConvolutionGradientState[];
    reloadWeightsAndBiasesFromDataSource(): void;
    /**
     * @paramLabel with
     */
    reloadWeightsAndBiases(_with: MetalPerformanceShaders.MPSCNNConvolutionDataSource): void;
    /**
     * @paramLabel with
     * @paramLabel state
     */
    reloadWeightsAndBiases(_with: Metal.MTLCommandBuffer, state: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState): void;
    /**
     * @paramLabel with
     * @paramLabel resultStateCanBeTemporary
     */
    exportWeightsAndBiases(_with: Metal.MTLCommandBuffer, resultStateCanBeTemporary: Swift.Bool): MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState;
    /**
     * Initializes a convolution kernel.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a convolution kernel.
     */
    constructor();
}