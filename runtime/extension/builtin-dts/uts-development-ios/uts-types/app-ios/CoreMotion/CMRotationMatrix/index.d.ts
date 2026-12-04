import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

/**
 * The type of a structure representing a rotation matrix.
 */
export class CMRotationMatrix{
    constructor();
    /**
     * @paramLabel m11
     * @paramLabel m12
     * @paramLabel m13
     * @paramLabel m21
     * @paramLabel m22
     * @paramLabel m23
     * @paramLabel m31
     * @paramLabel m32
     * @paramLabel m33
     */
    constructor(m11: Swift.Double, m12: Swift.Double, m13: Swift.Double, m21: Swift.Double, m22: Swift.Double, m23: Swift.Double, m31: Swift.Double, m32: Swift.Double, m33: Swift.Double);
}