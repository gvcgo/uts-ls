import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

/**
 * The type for a quaternion representing a measurement of attitude.
 */
export class CMQuaternion{
    constructor();
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     * @paramLabel w
     */
    constructor(x: Swift.Double, y: Swift.Double, z: Swift.Double, w: Swift.Double);
}