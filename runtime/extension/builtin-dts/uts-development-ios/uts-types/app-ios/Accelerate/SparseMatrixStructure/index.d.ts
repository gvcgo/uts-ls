import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that represents the sparsity structure of a sparse matrix.
 */
export class SparseMatrixStructure{
    /**
     * Creates a new structure that represents the sparsity structure of a sparse matrix.
     * @paramLabel rowCount
     * @paramLabel columnCount
     * @paramLabel columnStarts
     * @paramLabel rowIndices
     * @paramLabel attributes
     * @paramLabel blockSize
     */
    constructor(rowCount: Swift.Int32, columnCount: Swift.Int32, columnStarts: Swift.UnsafeMutablePointer<Swift.Int>, rowIndices: Swift.UnsafeMutablePointer<Swift.Int32>, attributes: Accelerate.SparseAttributes_t, blockSize: Swift.UInt8);
}