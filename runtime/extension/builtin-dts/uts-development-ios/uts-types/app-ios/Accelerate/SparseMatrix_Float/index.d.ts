import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains a sparse matrix of single-precision, floating-point values.
 */
export class SparseMatrix_Float{
    /**
     * Creates a sparse matrix with the specified structure that contains single-precision values.
     * @paramLabel structure
     * @paramLabel data
     */
    constructor(structure: Accelerate.SparseMatrixStructure, data: Swift.UnsafeMutablePointer<Swift.Float>);
}