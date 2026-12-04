import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains a dense matrix of double-precision, floating-point values.
 */
export class DenseMatrix_Double{
    /**
     * Creates a new matrix of double-precision values.
     * @paramLabel rowCount
     * @paramLabel columnCount
     * @paramLabel columnStride
     * @paramLabel attributes
     * @paramLabel data
     */
    constructor(rowCount: Swift.Int32, columnCount: Swift.Int32, columnStride: Swift.Int32, attributes: Accelerate.SparseAttributes_t, data: Swift.UnsafeMutablePointer<Swift.Double>);
}