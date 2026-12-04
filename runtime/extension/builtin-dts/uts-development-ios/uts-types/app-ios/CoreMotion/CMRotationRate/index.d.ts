import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

/**
 * The type of structures representing a measurement of rotation rate.
 */
export class CMRotationRate{
    constructor();
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     */
    constructor(x: Swift.Double, y: Swift.Double, z: Swift.Double);
}