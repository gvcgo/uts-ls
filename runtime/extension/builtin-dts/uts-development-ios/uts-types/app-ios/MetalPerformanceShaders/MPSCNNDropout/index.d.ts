import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A dropout filter.
 */
export class MPSCNNDropout extends MetalPerformanceShaders.MPSCNNKernel{
    keepProbability: Swift.Float
    seed: Swift.Int
    maskStrideInPixels: Metal.MTLSize
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel keepProbability
     * @paramLabel seed
     * @paramLabel maskStrideInPixels
     */
    constructor(device: Metal.MTLDevice, keepProbability: Swift.Float, seed: Swift.Int, maskStrideInPixels: Metal.MTLSize);
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultState(sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNDropoutGradientState;
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultStateBatch(sourceImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSCNNDropoutGradientState;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultState(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSCNNDropoutGradientState;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultStateBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSCNNDropoutGradientState[];
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}