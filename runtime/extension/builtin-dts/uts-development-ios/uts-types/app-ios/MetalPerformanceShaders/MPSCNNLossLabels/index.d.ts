import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A class that stores the per-element weight buffer used by loss and gradient loss kernels.
 */
export class MPSCNNLossLabels extends MetalPerformanceShaders.MPSState{
    /**
     * @paramLabel device
     * @paramLabel labelsDescriptor
     */
    constructor(device: Metal.MTLDevice, labelsDescriptor: MetalPerformanceShaders.MPSCNNLossDataDescriptor);
    /**
     * @paramLabel device
     * @paramLabel lossImageSize
     * @paramLabel labelsDescriptor
     * @paramLabel weightsDescriptor
     */
    constructor(device: Metal.MTLDevice, lossImageSize: Metal.MTLSize, labelsDescriptor: MetalPerformanceShaders.MPSCNNLossDataDescriptor, weightsDescriptor: MetalPerformanceShaders.MPSCNNLossDataDescriptor);
    /**
     * @paramLabel device
     * @paramLabel lossImageSize
     * @paramLabel labelsImage
     * @paramLabel weightsImage
     */
    constructor(device: Metal.MTLDevice, lossImageSize: Metal.MTLSize, labelsImage: MetalPerformanceShaders.MPSImage, weightsImage: MetalPerformanceShaders.MPSImage);
    lossImage(): MetalPerformanceShaders.MPSImage;
    labelsImage(): MetalPerformanceShaders.MPSImage;
    weightsImage(): MetalPerformanceShaders.MPSImage;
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