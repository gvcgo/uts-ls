import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Options for creating a generalized minimal residual (GMRES) method.
 */
export class SparseGMRESOptions{
    /**
     * Returns a new GMRES options structure using the specified parameters.
     */
    constructor();
    /**
     * Returns a new GMRES options structure using the specified parameters.
     * @paramLabel reportError
     * @paramLabel variant
     * @paramLabel nvec
     * @paramLabel maxIterations
     * @paramLabel atol
     * @paramLabel rtol
     * @paramLabel reportStatus
     */
    constructor(reportError: (param0: (Swift.UnsafePointer<Swift.Int8>))=> void, variant: Accelerate.SparseGMRESVariant_t, nvec: Swift.Int32, maxIterations: Swift.Int32, atol: Swift.Double, rtol: Swift.Double, reportStatus: (param0: (Swift.UnsafePointer<Swift.Int8>))=> void);
}