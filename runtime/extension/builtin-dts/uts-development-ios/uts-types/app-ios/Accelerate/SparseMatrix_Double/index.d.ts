import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains a sparse matrix of double-precision, floating-point values.
 */
export class SparseMatrix_Double{
    /**
     * Creates a sparse matrix with the specified structure that contains double-precision values.
     * @paramLabel structure
     * @paramLabel data
     */
    constructor(structure: Accelerate.SparseMatrixStructure, data: Swift.UnsafeMutablePointer<Swift.Double>);
}