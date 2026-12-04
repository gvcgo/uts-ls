import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A transposed convolution kernel.
 */
export class MPSCNNConvolutionTranspose extends MetalPerformanceShaders.MPSCNNKernel{
    inputFeatureChannels: Swift.Int
    outputFeatureChannels: Swift.Int
    kernelOffsetX: Swift.Int
    kernelOffsetY: Swift.Int
    groups: Swift.Int
    accumulatorPrecisionOption: MetalPerformanceShaders.MPSNNConvolutionAccumulatorPrecisionOption
    dataSource: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    /**
     * Initializes a transposed convolution kernel.
     * @paramLabel device
     * @paramLabel weights
     */
    constructor(device: Metal.MTLDevice, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
    /**
     * Initializes a transposed convolution kernel.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel convolutionGradientState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientState): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel convolutionGradientStates
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], convolutionGradientStates: MetalPerformanceShaders.MPSCNNConvolutionGradientState[]): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel convolutionGradientState
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientState, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel convolutionGradientStates
     * @paramLabel destinationImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], convolutionGradientStates: MetalPerformanceShaders.MPSCNNConvolutionGradientState[], destinationImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultState(sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSCNNConvolutionGradientState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNConvolutionTransposeGradientState;
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultStateBatch(sourceImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSCNNConvolutionGradientState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSCNNConvolutionTransposeGradientState[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultState(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSCNNConvolutionGradientState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNConvolutionTransposeGradientState;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultStateBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSCNNConvolutionGradientState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSCNNConvolutionTransposeGradientState[];
    reloadWeightsAndBiasesFromDataSource(): void;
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
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel convolutionGradientState
     * @paramLabel destinationState
     * @paramLabel destinationStateIsTemporary
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientState, destinationState: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel convolutionGradientStates
     * @paramLabel destinationStates
     * @paramLabel destinationStateIsTemporary
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], convolutionGradientStates: MetalPerformanceShaders.MPSCNNConvolutionGradientState[], destinationStates: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSImage[];
    /**
     * Initializes a transposed convolution kernel.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a transposed convolution kernel.
     */
    constructor();
}