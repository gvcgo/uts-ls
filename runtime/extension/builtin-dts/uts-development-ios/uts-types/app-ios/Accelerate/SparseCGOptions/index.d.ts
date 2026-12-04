import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Options for creating a conjugate gradient (CG) method.
 */
export class SparseCGOptions{
    /**
     * Returns a new CG options structure using the specified parameters.
     */
    constructor();
    /**
     * Returns a new CG options structure using the specified parameters.
     * @paramLabel reportError
     * @paramLabel maxIterations
     * @paramLabel atol
     * @paramLabel rtol
     * @paramLabel reportStatus
     */
    constructor(reportError: (param0: (Swift.UnsafePointer<Swift.Int8>))=> void, maxIterations: Swift.Int32, atol: Swift.Double, rtol: Swift.Double, reportStatus: (param0: (Swift.UnsafePointer<Swift.Int8>))=> void);
}