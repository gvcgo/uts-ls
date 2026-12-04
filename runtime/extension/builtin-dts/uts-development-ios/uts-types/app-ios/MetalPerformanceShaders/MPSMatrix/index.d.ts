import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A 2D array of data that stores the data's values.
 */
export class MPSMatrix extends ObjectiveC.NSObject{
    /**
     * The device on which the matrix will be used.
     */
    device: Metal.MTLDevice
    /**
     * The number of rows in the matrix.
     */
    rows: Swift.Int
    /**
     * The number of columns in the matrix.
     */
    columns: Swift.Int
    matrices: Swift.Int
    /**
     * The type of the values in the matrix.
     */
    dataType: MetalPerformanceShaders.MPSDataType
    /**
     * The stride, in bytes, between corresponding elements of consecutive rows in the matrix.
     */
    rowBytes: Swift.Int
    matrixBytes: Swift.Int
    offset: Swift.Int
    /**
     * The buffer that stores the matrix data.
     */
    data: Metal.MTLBuffer
    /**
     * Initializes a matrix with a buffer.
     * @paramLabel buffer
     * @paramLabel descriptor
     */
    constructor(buffer: Metal.MTLBuffer, descriptor: MetalPerformanceShaders.MPSMatrixDescriptor);
    /**
     * Initializes a matrix with a buffer.
     * @paramLabel buffer
     * @paramLabel offset
     * @paramLabel descriptor
     */
    constructor(buffer: Metal.MTLBuffer, offset: Swift.Int, descriptor: MetalPerformanceShaders.MPSMatrixDescriptor);
    /**
     * Initializes a matrix with a buffer.
     * @paramLabel device
     * @paramLabel descriptor
     */
    constructor(device: Metal.MTLDevice, descriptor: MetalPerformanceShaders.MPSMatrixDescriptor);
    /**
     * @paramLabel on
     */
    synchronize(on: Metal.MTLCommandBuffer): void;
    resourceSize(): Swift.Int;
}