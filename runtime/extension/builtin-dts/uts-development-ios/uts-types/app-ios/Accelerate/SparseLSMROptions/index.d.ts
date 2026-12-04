import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Options for creating a least squares minimum residual method.
 */
export class SparseLSMROptions{
    /**
     * Returns a new LSMR options structure using the specified parameters.
     */
    constructor();
    /**
     * Returns a new LSMR options structure using the specified parameters.
     * @paramLabel reportError
     * @paramLabel lambda
     * @paramLabel nvec
     * @paramLabel convergenceTest
     * @paramLabel atol
     * @paramLabel rtol
     * @paramLabel btol
     * @paramLabel conditionLimit
     * @paramLabel maxIterations
     * @paramLabel reportStatus
     */
    constructor(reportError: (param0: (Swift.UnsafePointer<Swift.Int8>))=> void, lambda: Swift.Double, nvec: Swift.Int32, convergenceTest: Accelerate.SparseLSMRConvergenceTest_t, atol: Swift.Double, rtol: Swift.Double, btol: Swift.Double, conditionLimit: Swift.Double, maxIterations: Swift.Int32, reportStatus: (param0: (Swift.UnsafePointer<Swift.Int8>))=> void);
}