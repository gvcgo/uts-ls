import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An object that stores statistics required to execute batch normalization.
 */
export class MPSCNNBatchNormalizationStatistics extends MetalPerformanceShaders.MPSCNNKernel{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel sourceImages
     * @paramLabel batchNormalizationState
     */
    encodeBatch(to: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}