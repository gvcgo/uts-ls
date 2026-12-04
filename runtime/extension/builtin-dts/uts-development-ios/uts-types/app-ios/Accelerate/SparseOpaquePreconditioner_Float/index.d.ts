import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that represents a single-precision preconditioner.
 */
export class SparseOpaquePreconditioner_Float{
    /**
     * Creates a new single-precision preconditioner.
     * @paramLabel type
     * @paramLabel mem
     * @paramLabel apply
     */
    constructor(type: Accelerate.SparsePreconditioner_t, mem: Swift.UnsafeMutableRawPointer, apply: (param0: [Swift.UnsafeMutableRawPointer, Accelerate.CBLAS_TRANSPOSE, Accelerate.DenseMatrix_Float, Accelerate.DenseMatrix_Float])=> void);
}