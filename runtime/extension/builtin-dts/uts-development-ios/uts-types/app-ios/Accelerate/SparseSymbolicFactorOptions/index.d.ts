import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains options that affect the symbolic stage of a sparse factorization.
 */
export class SparseSymbolicFactorOptions{
    /**
     * Creates a new structure that contains options that affect the symbolic stage of a sparse factorization.
     * @paramLabel control
     * @paramLabel orderMethod
     * @paramLabel order
     * @paramLabel ignoreRowsAndColumns
     * @paramLabel malloc
     * @paramLabel free
     * @paramLabel reportError
     */
    constructor(control: Accelerate.SparseControl_t, orderMethod: Accelerate.SparseOrder_t, order: Swift.UnsafeMutablePointer<Swift.Int32>, ignoreRowsAndColumns: Swift.UnsafeMutablePointer<Swift.Int32>, malloc: (param0: (Swift.Int))=> Swift.UnsafeMutableRawPointer, free: (param0: (Swift.UnsafeMutableRawPointer))=> void, reportError: (param0: (Swift.UnsafePointer<Swift.Int8>))=> void);
}