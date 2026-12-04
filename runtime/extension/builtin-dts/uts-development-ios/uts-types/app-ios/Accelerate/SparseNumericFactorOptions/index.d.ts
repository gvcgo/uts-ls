import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains options that affect the numerical stage of a sparse factorization.
 */
export class SparseNumericFactorOptions{
    /**
     * Returns a new numeric factor options structure with default properties.
     */
    constructor();
    /**
     * Returns a new numeric factor options structure with default properties.
     * @paramLabel control
     * @paramLabel scalingMethod
     * @paramLabel scaling
     * @paramLabel pivotTolerance
     * @paramLabel zeroTolerance
     */
    constructor(control: Accelerate.SparseControl_t, scalingMethod: Accelerate.SparseScaling_t, scaling: Swift.UnsafeMutableRawPointer, pivotTolerance: Swift.Double, zeroTolerance: Swift.Double);
}