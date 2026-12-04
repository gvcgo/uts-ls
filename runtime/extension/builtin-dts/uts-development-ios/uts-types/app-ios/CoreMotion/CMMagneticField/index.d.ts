import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

/**
 * A structure containing 3-axis magnetometer data
 */
export class CMMagneticField{
    constructor();
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     */
    constructor(x: Swift.Double, y: Swift.Double, z: Swift.Double);
}