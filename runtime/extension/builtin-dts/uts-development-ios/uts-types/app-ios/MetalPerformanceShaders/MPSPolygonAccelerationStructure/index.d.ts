import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSPolygonAccelerationStructure extends MetalPerformanceShaders.MPSAccelerationStructure{
    polygonType: MetalPerformanceShaders.MPSPolygonType
    vertexStride: Swift.Int
    indexType: MetalPerformanceShaders.MPSDataType
    vertexBuffer: Metal.MTLBuffer
    vertexBufferOffset: Swift.Int
    indexBuffer: Metal.MTLBuffer
    indexBufferOffset: Swift.Int
    maskBuffer: Metal.MTLBuffer
    maskBufferOffset: Swift.Int
    polygonCount: Swift.Int
    polygonBuffers: MetalPerformanceShaders.MPSPolygonBuffer[]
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