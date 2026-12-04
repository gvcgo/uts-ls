import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A gradient convolution kernel.
 */
export class MPSCNNConvolutionGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
    sourceGradientFeatureChannels: Swift.Int
    sourceImageFeatureChannels: Swift.Int
    groups: Swift.Int
    channelMultiplier: Swift.Int
    dataSource: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    gradientOption: MetalPerformanceShaders.MPSCNNConvolutionGradientOption
    serializeWeightsAndBiases: Swift.Bool
    /**
     * @paramLabel device
     * @paramLabel weights
     */
    constructor(device: Metal.MTLDevice, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    reloadWeightsAndBiasesFromDataSource(): void;
    /**
     * @paramLabel with
     * @paramLabel state
     */
    reloadWeightsAndBiases(_with: Metal.MTLCommandBuffer, state: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}