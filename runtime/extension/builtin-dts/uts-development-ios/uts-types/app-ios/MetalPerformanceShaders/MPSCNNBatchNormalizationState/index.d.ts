import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An object that stores data required to execute batch normalization.
 */
export class MPSCNNBatchNormalizationState extends MetalPerformanceShaders.MPSNNGradientState{
    batchNormalization: MetalPerformanceShaders.MPSCNNBatchNormalization
    reset(): void;
    gamma(): Metal.MTLBuffer;
    beta(): Metal.MTLBuffer;
    mean(): Metal.MTLBuffer;
    variance(): Metal.MTLBuffer;
    gradientForGamma(): Metal.MTLBuffer;
    gradientForBeta(): Metal.MTLBuffer;
    /**
     * @paramLabel device
     * @paramLabel bufferSize
     */
    constructor(device: Metal.MTLDevice, bufferSize: Swift.Int);
    /**
     * @paramLabel device
     * @paramLabel textureDescriptor
     */
    constructor(device: Metal.MTLDevice, textureDescriptor: Metal.MTLTextureDescriptor);
    /**
     * @paramLabel device
     * @paramLabel resourceList
     */
    constructor(device: Metal.MTLDevice, resourceList: MetalPerformanceShaders.MPSStateResourceList);
    /**
     * @paramLabel resources
     */
    constructor(resources: Metal.MTLResource[]);
}