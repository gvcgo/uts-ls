import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

/**
 * An object that stores mean and variance terms used to execute batch normalization.
 */
export class MPSCNNNormalizationMeanAndVarianceState extends MetalPerformanceShaders.MPSState{
    mean: Metal.MTLBuffer
    variance: Metal.MTLBuffer
    /**
     * @paramLabel mean
     * @paramLabel variance
     */
    constructor(mean: Metal.MTLBuffer, variance: Metal.MTLBuffer);
    /**
     * @paramLabel with
     * @paramLabel numberOfFeatureChannels
     */
    static temporaryState(_with: Metal.MTLCommandBuffer, numberOfFeatureChannels: Swift.Int): MPSCNNNormalizationMeanAndVarianceState;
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