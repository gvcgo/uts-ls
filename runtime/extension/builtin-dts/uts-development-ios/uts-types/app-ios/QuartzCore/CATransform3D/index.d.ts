import * as CoreGraphics from 'CoreGraphics';
import * as QuartzCore from 'QuartzCore';

/**
 * The standard transform matrix used throughout Core Animation.
 */
export class CATransform3D{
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
    constructor(m11: CoreGraphics.CGFloat, m12: CoreGraphics.CGFloat, m13: CoreGraphics.CGFloat, m14: CoreGraphics.CGFloat, m21: CoreGraphics.CGFloat, m22: CoreGraphics.CGFloat, m23: CoreGraphics.CGFloat, m24: CoreGraphics.CGFloat, m31: CoreGraphics.CGFloat, m32: CoreGraphics.CGFloat, m33: CoreGraphics.CGFloat, m34: CoreGraphics.CGFloat, m41: CoreGraphics.CGFloat, m42: CoreGraphics.CGFloat, m43: CoreGraphics.CGFloat, m44: CoreGraphics.CGFloat);
}