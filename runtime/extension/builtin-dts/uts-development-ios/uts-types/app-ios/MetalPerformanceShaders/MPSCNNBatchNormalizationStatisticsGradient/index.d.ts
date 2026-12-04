import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An object that stores the gradient of the loss function with respect to the batch statistics and batch normalization weights.
 */
export class MPSCNNBatchNormalizationStatisticsGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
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
     * @paramLabel sourceGradients
     * @paramLabel sourceImages
     * @paramLabel batchNormalizationState
     */
    encodeBatch(to: Metal.MTLCommandBuffer, sourceGradients: MetalPerformanceShaders.MPSImage[], sourceImages: MetalPerformanceShaders.MPSImage[], batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState): void;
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