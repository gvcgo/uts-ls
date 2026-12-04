import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that represents the factorization of a matrix of double-precision, floating-point values.
 */
export class SparseOpaqueFactorization_Double{
    /**
     * Creates a new opaque factorization with the specified parameters.
     */
    constructor();
    /**
     * Creates a new opaque factorization with the specified parameters.
     * @paramLabel status
     * @paramLabel attributes
     * @paramLabel symbolicFactorization
     * @paramLabel userFactorStorage
     * @paramLabel numericFactorization
     * @paramLabel solveWorkspaceRequiredStatic
     * @paramLabel solveWorkspaceRequiredPerRHS
     */
    constructor(status: Accelerate.SparseStatus_t, attributes: Accelerate.SparseAttributes_t, symbolicFactorization: Accelerate.SparseOpaqueSymbolicFactorization, userFactorStorage: Swift.Bool, numericFactorization: Swift.UnsafeMutableRawPointer, solveWorkspaceRequiredStatic: Swift.Int, solveWorkspaceRequiredPerRHS: Swift.Int);
}