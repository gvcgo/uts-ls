import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A class that holds data from a forward pass to be used in a backward pass.
 */
export class MPSRNNMatrixTrainingState extends MetalPerformanceShaders.MPSState{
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