import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains a dense matrix of single-precision, floating-point values.
 */
export class DenseMatrix_Float{
    /**
     * Creates a new matrix of single-precision values.
     * @paramLabel rowCount
     * @paramLabel columnCount
     * @paramLabel columnStride
     * @paramLabel attributes
     * @paramLabel data
     */
    constructor(rowCount: Swift.Int32, columnCount: Swift.Int32, columnStride: Swift.Int32, attributes: Accelerate.SparseAttributes_t, data: Swift.UnsafeMutablePointer<Swift.Float>);
}