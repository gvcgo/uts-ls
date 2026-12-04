import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A semi-opaque type that represents symbolic matrix factorization.
 */
export class SparseOpaqueSymbolicFactorization{
    /**
     * Creates an opaque symbolic factorization.
     */
    constructor();
    /**
     * Creates an opaque symbolic factorization.
     * @paramLabel status
     * @paramLabel rowCount
     * @paramLabel columnCount
     * @paramLabel attributes
     * @paramLabel blockSize
     * @paramLabel type
     * @paramLabel factorization
     * @paramLabel workspaceSize_Float
     * @paramLabel workspaceSize_Double
     * @paramLabel factorSize_Float
     * @paramLabel factorSize_Double
     */
    constructor(status: Accelerate.SparseStatus_t, rowCount: Swift.Int32, columnCount: Swift.Int32, attributes: Accelerate.SparseAttributes_t, blockSize: Swift.UInt8, type: Accelerate.SparseFactorization_t, factorization: Swift.UnsafeMutableRawPointer, workspaceSize_Float: Swift.Int, workspaceSize_Double: Swift.Int, factorSize_Float: Swift.Int, factorSize_Double: Swift.Int);
}