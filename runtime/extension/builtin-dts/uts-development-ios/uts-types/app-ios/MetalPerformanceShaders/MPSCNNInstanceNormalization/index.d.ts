import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * An instance normalization kernel.
 */
export class MPSCNNInstanceNormalization extends MetalPerformanceShaders.MPSCNNKernel{
    epsilon: Swift.Float
    dataSource: MetalPerformanceShaders.MPSCNNInstanceNormalizationDataSource
    /**
     * @paramLabel device
     * @paramLabel dataSource
     */
    constructor(device: Metal.MTLDevice, dataSource: MetalPerformanceShaders.MPSCNNInstanceNormalizationDataSource);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel _
     */
    reloadDataSource(param1: MetalPerformanceShaders.MPSCNNInstanceNormalizationDataSource): void;
    reloadGammaAndBetaFromDataSource(): void;
    /**
     * @paramLabel with
     * @paramLabel gammaAndBetaState
     */
    reloadGammaAndBeta(_with: Metal.MTLCommandBuffer, gammaAndBetaState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultState(sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNInstanceNormalizationGradientState;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultState(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNInstanceNormalizationGradientState;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}