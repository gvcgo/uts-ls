import * as simd from 'simd';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * A representation of a 4 x 4 matrix.
 */
export class SCNMatrix4{
    constructor();
    /**
     * @paramLabel m11
     * @paramLabel m12
     * @paramLabel m13
     * @paramLabel m14
     * @paramLabel m21
     * @paramLabel m22
     * @paramLabel m23
     * @paramLabel m24
     * @paramLabel m31
     * @paramLabel m32
     * @paramLabel m33
     * @paramLabel m34
     * @paramLabel m41
     * @paramLabel m42
     * @paramLabel m43
     * @paramLabel m44
     */
    constructor(m11: Swift.Float, m12: Swift.Float, m13: Swift.Float, m14: Swift.Float, m21: Swift.Float, m22: Swift.Float, m23: Swift.Float, m24: Swift.Float, m31: Swift.Float, m32: Swift.Float, m33: Swift.Float, m34: Swift.Float, m41: Swift.Float, m42: Swift.Float, m43: Swift.Float, m44: Swift.Float);
    /**
     * @paramLabel _
     */
    constructor(param1: simd.simd_float4x4);
    /**
     * @paramLabel _
     */
    constructor(param1: simd.simd_double4x4);
}