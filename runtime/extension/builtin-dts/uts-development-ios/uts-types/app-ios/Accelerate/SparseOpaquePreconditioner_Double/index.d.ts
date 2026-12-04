import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that represents a double-precision preconditioner.
 */
export class SparseOpaquePreconditioner_Double{
    /**
     * Creates a new double-precision preconditioner.
     * @paramLabel type
     * @paramLabel mem
     * @paramLabel apply
     */
    constructor(type: Accelerate.SparsePreconditioner_t, mem: Swift.UnsafeMutableRawPointer, apply: (param0: [Swift.UnsafeMutableRawPointer, Accelerate.CBLAS_TRANSPOSE, Accelerate.DenseMatrix_Double, Accelerate.DenseMatrix_Double])=> void);
}