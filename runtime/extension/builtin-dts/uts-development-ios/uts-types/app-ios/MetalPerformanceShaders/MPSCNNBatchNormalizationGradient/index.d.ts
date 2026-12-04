import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A gradient batch normalization kernel.
 */
export class MPSCNNBatchNormalizationGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
    /**
     * @paramLabel device
     * @paramLabel fusedNeuronDescriptor
     */
    constructor(device: Metal.MTLDevice, fusedNeuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel batchNormalizationState
     * @paramLabel destinationGradient
     */
    encode(to: Metal.MTLCommandBuffer, sourceGradient: MetalPerformanceShaders.MPSImage, sourceImage: MetalPerformanceShaders.MPSImage, batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, destinationGradient: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel to
     * @paramLabel sourceGradients
     * @paramLabel sourceImages
     * @paramLabel batchNormalizationState
     * @paramLabel destinationGradients
     */
    encodeBatch(to: Metal.MTLCommandBuffer, sourceGradients: MetalPerformanceShaders.MPSImage[], sourceImages: MetalPerformanceShaders.MPSImage[], batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, destinationGradients: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel to
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel batchNormalizationState
     */
    encode(to: Metal.MTLCommandBuffer, sourceGradient: MetalPerformanceShaders.MPSImage, sourceImage: MetalPerformanceShaders.MPSImage, batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel to
     * @paramLabel sourceGradients
     * @paramLabel sourceImages
     * @paramLabel batchNormalizationState
     */
    encodeBatch(to: Metal.MTLCommandBuffer, sourceGradients: MetalPerformanceShaders.MPSImage[], sourceImages: MetalPerformanceShaders.MPSImage[], batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}