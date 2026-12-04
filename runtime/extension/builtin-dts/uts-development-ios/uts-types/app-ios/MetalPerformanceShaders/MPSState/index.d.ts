import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An opaque data container for large storage in MPS CNN filters.
 */
export class MPSState extends ObjectiveC.NSObject{
    /**
     * @paramLabel with
     * @paramLabel bufferSize
     */
    static temporaryState(_with: Metal.MTLCommandBuffer, bufferSize: Swift.Int): MPSState;
    /**
     * @paramLabel with
     * @paramLabel textureDescriptor
     */
    static temporaryState(_with: Metal.MTLCommandBuffer, textureDescriptor: Metal.MTLTextureDescriptor): MPSState;
    /**
     * @paramLabel with
     */
    static temporaryState(_with: Metal.MTLCommandBuffer): MPSState;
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
     * @paramLabel with
     * @paramLabel resourceList
     */
    static temporaryState(_with: Metal.MTLCommandBuffer, resourceList: MetalPerformanceShaders.MPSStateResourceList): MPSState;
    /**
     * @paramLabel resources
     */
    constructor(resources: Metal.MTLResource[]);
    resourceCount: Swift.Int
    /**
     * @paramLabel at
     * @paramLabel allocateMemory
     */
    resource(at: Swift.Int, allocateMemory: Swift.Bool): Metal.MTLResource;
    readCount: Swift.Int
    isTemporary: Swift.Bool
    label: Swift.String
    /**
     * @paramLabel at
     */
    bufferSize(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel at
     */
    textureInfo(at: Swift.Int): MetalPerformanceShaders.MPSStateTextureInfo;
    /**
     * @paramLabel at
     */
    resourceType(at: Swift.Int): MetalPerformanceShaders.MPSStateResourceType;
    /**
     * @paramLabel on
     */
    synchronize(on: Metal.MTLCommandBuffer): void;
    resourceSize(): Swift.Int;
    /**
     * @paramLabel forSourceImages
     * @paramLabel sourceStates
     * @paramLabel for
     * @paramLabel suggestedDescriptor
     */
    destinationImageDescriptor(forSourceImages: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[], _for: MetalPerformanceShaders.MPSKernel, suggestedDescriptor: MetalPerformanceShaders.MPSImageDescriptor): MetalPerformanceShaders.MPSImageDescriptor;
    resource: Metal.MTLResource
}