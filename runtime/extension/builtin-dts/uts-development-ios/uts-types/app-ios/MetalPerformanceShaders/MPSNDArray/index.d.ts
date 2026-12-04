import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNDArray extends ObjectiveC.NSObject{
    static defaultAllocator(): MetalPerformanceShaders.MPSNDArrayAllocator;
    label: Swift.String
    dataType: MetalPerformanceShaders.MPSDataType
    dataTypeSize: Swift.Int
    numberOfDimensions: Swift.Int
    /**
     * @paramLabel ofDimension
     */
    length(ofDimension: Swift.Int): Swift.Int;
    device: Metal.MTLDevice
    descriptor(): MetalPerformanceShaders.MPSNDArrayDescriptor;
    /**
     * @paramLabel device
     * @paramLabel descriptor
     */
    constructor(device: Metal.MTLDevice, descriptor: MetalPerformanceShaders.MPSNDArrayDescriptor);
    /**
     * @paramLabel device
     * @paramLabel scalar
     */
    constructor(device: Metal.MTLDevice, scalar: Swift.Double);
    resourceSize(): Swift.Int;
    /**
     * @paramLabel with
     * @paramLabel descriptor
     * @paramLabel aliasing
     */
    arrayView(_with: Metal.MTLCommandBuffer, descriptor: MetalPerformanceShaders.MPSNDArrayDescriptor, aliasing: MetalPerformanceShaders.MPSAliasingStrategy): MetalPerformanceShaders.MPSNDArray;
    parent: MetalPerformanceShaders.MPSNDArray
    /**
     * @paramLabel with
     * @paramLabel to
     * @paramLabel destinationDataType
     * @paramLabel offset
     * @paramLabel rowStrides
     */
    exportData(_with: Metal.MTLCommandBuffer, to: Metal.MTLBuffer, destinationDataType: MetalPerformanceShaders.MPSDataType, offset: Swift.Int, rowStrides: Swift.UnsafeMutablePointer<Swift.Int>): void;
    /**
     * @paramLabel with
     * @paramLabel from
     * @paramLabel sourceDataType
     * @paramLabel offset
     * @paramLabel rowStrides
     */
    importData(_with: Metal.MTLCommandBuffer, from: Metal.MTLBuffer, sourceDataType: MetalPerformanceShaders.MPSDataType, offset: Swift.Int, rowStrides: Swift.UnsafeMutablePointer<Swift.Int>): void;
    /**
     * @paramLabel with
     * @paramLabel to
     * @paramLabel offset
     */
    exportData(_with: Metal.MTLCommandBuffer, to: MetalPerformanceShaders.MPSImage[], offset: MetalPerformanceShaders.MPSImageCoordinate): void;
    /**
     * @paramLabel with
     * @paramLabel from
     * @paramLabel offset
     */
    importData(_with: Metal.MTLCommandBuffer, from: MetalPerformanceShaders.MPSImage[], offset: MetalPerformanceShaders.MPSImageCoordinate): void;
    /**
     * @paramLabel _
     * @paramLabel strideBytes
     */
    readBytes(param1: Swift.UnsafeMutableRawPointer, strideBytes: Swift.UnsafeMutablePointer<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel strideBytes
     */
    writeBytes(param1: Swift.UnsafeMutableRawPointer, strideBytes: Swift.UnsafeMutablePointer<Swift.Int>): void;
    /**
     * @paramLabel on
     */
    synchronize(on: Metal.MTLCommandBuffer): void;
}