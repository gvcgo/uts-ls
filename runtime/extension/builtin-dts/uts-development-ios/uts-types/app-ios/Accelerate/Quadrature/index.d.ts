export * from "./Error"
export * from "./QAGPointsPerInterval"
export * from "./Integrator"

import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that approximates the definite integral of a function over a finite interval.
 */
export class Quadrature{
    /**
     * Initializes and returns a quadrature instance.
     * @paramLabel integrator
     * @paramLabel absoluteTolerance
     * @paramLabel relativeTolerance
     */
    constructor(integrator: Accelerate.Quadrature.Integrator, absoluteTolerance: Swift.Double, relativeTolerance: Swift.Double);
    /**
     * The requested absolute tolerance on the result.
     */
    absoluteTolerance: Swift.Double
    /**
     * The requested relative tolerance on the result.
     */
    relativeTolerance: Swift.Double
    /**
     * Performs the integration over the supplied vector function.
     * @paramLabel over
     * @paramLabel integrand
     */
    integrate(over: Swift.ClosedRange<Swift.Double>, integrand: (param0: [Swift.UnsafeBufferPointer<Swift.Double>, Swift.UnsafeMutableBufferPointer<Swift.Double>])=> void): Swift.Result<Error>;
    /**
     * Performs the integration over the supplied vector function.
     * @paramLabel over
     * @paramLabel integrand
     */
    integrate(over: Swift.ClosedRange<Swift.Double>, integrand: (param0: (Swift.Double))=> Swift.Double): Swift.Result<Error>;
}