import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

/**
 * An object that stores gamma and beta terms used to apply a scale and bias in instance- or batch-normalization operations.
 */
export class MPSCNNNormalizationGammaAndBetaState extends MetalPerformanceShaders.MPSState{
    gamma: Metal.MTLBuffer
    beta: Metal.MTLBuffer
    /**
     * @paramLabel gamma
     * @paramLabel beta
     */
    constructor(gamma: Metal.MTLBuffer, beta: Metal.MTLBuffer);
    /**
     * @paramLabel with
     * @paramLabel numberOfFeatureChannels
     */
    static temporaryState(_with: Metal.MTLCommandBuffer, numberOfFeatureChannels: Swift.Int): MPSCNNNormalizationGammaAndBetaState;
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
     * @paramLabel resource
     */
    constructor(resource: Metal.MTLResource);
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