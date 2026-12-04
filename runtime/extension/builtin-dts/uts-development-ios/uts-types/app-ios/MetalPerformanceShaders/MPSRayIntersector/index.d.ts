import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

/**
 * A kernel that performs intersection tests between rays and geometry.
 */
export class MPSRayIntersector extends MetalPerformanceShaders.MPSKernel{
    cullMode: Metal.MTLCullMode
    frontFacingWinding: Metal.MTLWinding
    triangleIntersectionTestType: MetalPerformanceShaders.MPSTriangleIntersectionTestType
    boundingBoxIntersectionTestType: MetalPerformanceShaders.MPSBoundingBoxIntersectionTestType
    rayMaskOptions: MetalPerformanceShaders.MPSRayMaskOptions
    rayMaskOperator: MetalPerformanceShaders.MPSRayMaskOperator
    rayStride: Swift.Int
    intersectionStride: Swift.Int
    rayDataType: MetalPerformanceShaders.MPSRayDataType
    intersectionDataType: MetalPerformanceShaders.MPSIntersectionDataType
    rayIndexDataType: MetalPerformanceShaders.MPSDataType
    rayMask: Swift.UInt32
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
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSRayIntersector;
    /**
     * @paramLabel rayCount
     */
    recommendedMinimumRayBatchSize(rayCount: Swift.Int): Swift.Int;
    /**
     * @paramLabel with
     */
    encode(_with: Foundation.NSCoder): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel intersectionType
     * @paramLabel rayBuffer
     * @paramLabel rayBufferOffset
     * @paramLabel intersectionBuffer
     * @paramLabel intersectionBufferOffset
     * @paramLabel rayCount
     * @paramLabel accelerationStructure
     */
    encodeIntersection(commandBuffer: Metal.MTLCommandBuffer, intersectionType: MetalPerformanceShaders.MPSIntersectionType, rayBuffer: Metal.MTLBuffer, rayBufferOffset: Swift.Int, intersectionBuffer: Metal.MTLBuffer, intersectionBufferOffset: Swift.Int, rayCount: Swift.Int, accelerationStructure: MetalPerformanceShaders.MPSAccelerationStructure): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel intersectionType
     * @paramLabel rayBuffer
     * @paramLabel rayBufferOffset
     * @paramLabel intersectionBuffer
     * @paramLabel intersectionBufferOffset
     * @paramLabel rayCountBuffer
     * @paramLabel rayCountBufferOffset
     * @paramLabel accelerationStructure
     */
    encodeIntersection(commandBuffer: Metal.MTLCommandBuffer, intersectionType: MetalPerformanceShaders.MPSIntersectionType, rayBuffer: Metal.MTLBuffer, rayBufferOffset: Swift.Int, intersectionBuffer: Metal.MTLBuffer, intersectionBufferOffset: Swift.Int, rayCountBuffer: Metal.MTLBuffer, rayCountBufferOffset: Swift.Int, accelerationStructure: MetalPerformanceShaders.MPSAccelerationStructure): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel intersectionType
     * @paramLabel rayBuffer
     * @paramLabel rayBufferOffset
     * @paramLabel rayIndexBuffer
     * @paramLabel rayIndexBufferOffset
     * @paramLabel intersectionBuffer
     * @paramLabel intersectionBufferOffset
     * @paramLabel rayIndexCount
     * @paramLabel accelerationStructure
     */
    encodeIntersection(commandBuffer: Metal.MTLCommandBuffer, intersectionType: MetalPerformanceShaders.MPSIntersectionType, rayBuffer: Metal.MTLBuffer, rayBufferOffset: Swift.Int, rayIndexBuffer: Metal.MTLBuffer, rayIndexBufferOffset: Swift.Int, intersectionBuffer: Metal.MTLBuffer, intersectionBufferOffset: Swift.Int, rayIndexCount: Swift.Int, accelerationStructure: MetalPerformanceShaders.MPSAccelerationStructure): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel intersectionType
     * @paramLabel rayBuffer
     * @paramLabel rayBufferOffset
     * @paramLabel rayIndexBuffer
     * @paramLabel rayIndexBufferOffset
     * @paramLabel intersectionBuffer
     * @paramLabel intersectionBufferOffset
     * @paramLabel rayIndexCountBuffer
     * @paramLabel rayIndexCountBufferOffset
     * @paramLabel accelerationStructure
     */
    encodeIntersection(commandBuffer: Metal.MTLCommandBuffer, intersectionType: MetalPerformanceShaders.MPSIntersectionType, rayBuffer: Metal.MTLBuffer, rayBufferOffset: Swift.Int, rayIndexBuffer: Metal.MTLBuffer, rayIndexBufferOffset: Swift.Int, intersectionBuffer: Metal.MTLBuffer, intersectionBufferOffset: Swift.Int, rayIndexCountBuffer: Metal.MTLBuffer, rayIndexCountBufferOffset: Swift.Int, accelerationStructure: MetalPerformanceShaders.MPSAccelerationStructure): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel intersectionType
     * @paramLabel rayTexture
     * @paramLabel intersectionTexture
     * @paramLabel accelerationStructure
     */
    encodeIntersection(commandBuffer: Metal.MTLCommandBuffer, intersectionType: MetalPerformanceShaders.MPSIntersectionType, rayTexture: Metal.MTLTexture, intersectionTexture: Metal.MTLTexture, accelerationStructure: MetalPerformanceShaders.MPSAccelerationStructure): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}