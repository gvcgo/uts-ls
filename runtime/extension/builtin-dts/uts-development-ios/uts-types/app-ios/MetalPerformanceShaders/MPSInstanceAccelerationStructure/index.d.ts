import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An acceleration structure built over instances of other acceleration structures.
 */
export class MPSInstanceAccelerationStructure extends MetalPerformanceShaders.MPSAccelerationStructure{
    accelerationStructures: MetalPerformanceShaders.MPSPolygonAccelerationStructure[]
    instanceBuffer: Metal.MTLBuffer
    instanceBufferOffset: Swift.Int
    transformBuffer: Metal.MTLBuffer
    transformBufferOffset: Swift.Int
    transformType: MetalPerformanceShaders.MPSTransformType
    maskBuffer: Metal.MTLBuffer
    maskBufferOffset: Swift.Int
    instanceCount: Swift.Int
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
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}