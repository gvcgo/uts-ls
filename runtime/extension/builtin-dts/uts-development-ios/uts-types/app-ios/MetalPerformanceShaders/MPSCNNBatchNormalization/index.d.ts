import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A batch normalization kernel.
 */
export class MPSCNNBatchNormalization extends MetalPerformanceShaders.MPSCNNKernel{
    numberOfFeatureChannels: Swift.Int
    epsilon: Swift.Float
    dataSource: MetalPerformanceShaders.MPSCNNBatchNormalizationDataSource
    /**
     * @paramLabel device
     * @paramLabel dataSource
     */
    constructor(device: Metal.MTLDevice, dataSource: MetalPerformanceShaders.MPSCNNBatchNormalizationDataSource);
    /**
     * @paramLabel device
     * @paramLabel dataSource
     * @paramLabel fusedNeuronDescriptor
     */
    constructor(device: Metal.MTLDevice, dataSource: MetalPerformanceShaders.MPSCNNBatchNormalizationDataSource, fusedNeuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel sourceImage
     * @paramLabel batchNormalizationState
     * @paramLabel destinationImage
     */
    encode(to: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel to
     * @paramLabel sourceImages
     * @paramLabel batchNormalizationState
     * @paramLabel destinationImages
     */
    encodeBatch(to: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, destinationImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultState(sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNBatchNormalizationState;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultState(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNBatchNormalizationState;
    /**
     * @paramLabel _
     */
    reloadDataSource(param1: MetalPerformanceShaders.MPSCNNBatchNormalizationDataSource): void;
    reloadGammaAndBetaFromDataSource(): void;
    reloadMeanAndVarianceFromDataSource(): void;
    /**
     * @paramLabel with
     * @paramLabel gammaAndBetaState
     */
    reloadGammaAndBeta(_with: Metal.MTLCommandBuffer, gammaAndBetaState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
    /**
     * @paramLabel with
     * @paramLabel meanAndVarianceState
     */
    reloadMeanAndVariance(_with: Metal.MTLCommandBuffer, meanAndVarianceState: MetalPerformanceShaders.MPSCNNNormalizationMeanAndVarianceState): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}