import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

/**
 * The type of a structure containing 3-axis acceleration values.
 */
export class CMAcceleration{
    constructor();
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     */
    constructor(x: Swift.Double, y: Swift.Double, z: Swift.Double);
}