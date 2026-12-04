import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * The base class for data structures that are built over geometry and used to accelerate ray tracing.
 */
export class MPSAccelerationStructure extends MetalPerformanceShaders.MPSKernel{
    group: MetalPerformanceShaders.MPSAccelerationStructureGroup
    boundingBox: MetalPerformanceShaders._MPSAxisAlignedBoundingBox
    status: MetalPerformanceShaders.MPSAccelerationStructureStatus
    usage: MetalPerformanceShaders.MPSAccelerationStructureUsage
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
     * @paramLabel group
     */
    constructor(group: MetalPerformanceShaders.MPSAccelerationStructureGroup);
    /**
     * @paramLabel coder
     * @paramLabel group
     */
    constructor(coder: Foundation.NSCoder, group: MetalPerformanceShaders.MPSAccelerationStructureGroup);
    rebuild(): void;
    /**
     * @paramLabel completionHandler
     */
    rebuild(completionHandler: (param0: (MetalPerformanceShaders.MPSAccelerationStructure))=> void): void;
    rebuild(): MetalPerformanceShaders.MPSAccelerationStructure;
    /**
     * @paramLabel commandBuffer
     */
    encodeRefit(commandBuffer: Metal.MTLCommandBuffer): void;
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSAccelerationStructure;
    /**
     * @paramLabel with
     * @paramLabel group
     */
    copy(_with: ObjectiveC.NSZone, group: MetalPerformanceShaders.MPSAccelerationStructureGroup): MPSAccelerationStructure;
    /**
     * @paramLabel with
     */
    encode(_with: Foundation.NSCoder): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}