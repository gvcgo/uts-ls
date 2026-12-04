import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A 1D array of data that stores the data's values.
 */
export class MPSVector extends ObjectiveC.NSObject{
    device: Metal.MTLDevice
    length: Swift.Int
    vectors: Swift.Int
    dataType: MetalPerformanceShaders.MPSDataType
    vectorBytes: Swift.Int
    offset: Swift.Int
    data: Metal.MTLBuffer
    /**
     * @paramLabel buffer
     * @paramLabel descriptor
     */
    constructor(buffer: Metal.MTLBuffer, descriptor: MetalPerformanceShaders.MPSVectorDescriptor);
    /**
     * @paramLabel buffer
     * @paramLabel offset
     * @paramLabel descriptor
     */
    constructor(buffer: Metal.MTLBuffer, offset: Swift.Int, descriptor: MetalPerformanceShaders.MPSVectorDescriptor);
    /**
     * @paramLabel device
     * @paramLabel descriptor
     */
    constructor(device: Metal.MTLDevice, descriptor: MetalPerformanceShaders.MPSVectorDescriptor);
    /**
     * @paramLabel on
     */
    synchronize(on: Metal.MTLCommandBuffer): void;
    resourceSize(): Swift.Int;
}