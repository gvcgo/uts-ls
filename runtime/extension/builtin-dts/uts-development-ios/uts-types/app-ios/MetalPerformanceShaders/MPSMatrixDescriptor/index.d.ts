import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A description of attributes used to create an MPS matrix.
 */
export class MPSMatrixDescriptor extends ObjectiveC.NSObject{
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
    /**
     * Creates a matrix descriptor with the specified dimensions and data type.
     * @paramLabel dimensions
     * @paramLabel columns
     * @paramLabel rowBytes
     * @paramLabel dataType
     */
    constructor(dimensions: Swift.Int, columns: Swift.Int, rowBytes: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType);
    /**
     * Creates a matrix descriptor with the specified dimensions and data type.
     * @paramLabel rows
     * @paramLabel columns
     * @paramLabel rowBytes
     * @paramLabel dataType
     */
    constructor(rows: Swift.Int, columns: Swift.Int, rowBytes: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType);
    /**
     * Creates a matrix descriptor with the specified dimensions and data type.
     * @paramLabel rows
     * @paramLabel columns
     * @paramLabel matrices
     * @paramLabel rowBytes
     * @paramLabel matrixBytes
     * @paramLabel dataType
     */
    constructor(rows: Swift.Int, columns: Swift.Int, matrices: Swift.Int, rowBytes: Swift.Int, matrixBytes: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType);
    /**
     * Determines the recommended matrix row stride, in bytes, for a given number of columns.
     * @paramLabel fromColumns
     * @paramLabel dataType
     */
    static rowBytes(fromColumns: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType): Swift.Int;
    /**
     * Determines the recommended matrix row stride, in bytes, for a given number of columns.
     * @paramLabel forColumns
     * @paramLabel dataType
     */
    static rowBytes(forColumns: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType): Swift.Int;
    /**
     * Creates a matrix descriptor with the specified dimensions and data type.
     */
    constructor();
}