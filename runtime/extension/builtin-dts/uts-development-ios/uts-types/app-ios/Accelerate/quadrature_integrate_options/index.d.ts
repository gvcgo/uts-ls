import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

export class quadrature_integrate_options{
    constructor();
    /**
     * @paramLabel integrator
     * @paramLabel abs_tolerance
     * @paramLabel rel_tolerance
     * @paramLabel qag_points_per_interval
     * @paramLabel max_intervals
     */
    constructor(integrator: Accelerate.quadrature_integrator, abs_tolerance: Swift.Double, rel_tolerance: Swift.Double, qag_points_per_interval: Swift.Int, max_intervals: Swift.Int);
}