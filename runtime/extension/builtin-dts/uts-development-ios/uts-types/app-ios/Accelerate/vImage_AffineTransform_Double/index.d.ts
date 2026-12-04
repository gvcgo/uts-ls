import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure for values that represent a double-precision affine transformation.
 */
export class vImage_AffineTransform_Double{
    /**
     * Returns a new affine transform.
     */
    constructor();
    /**
     * Returns a new affine transform.
     * @paramLabel a
     * @paramLabel b
     * @paramLabel c
     * @paramLabel d
     * @paramLabel tx
     * @paramLabel ty
     */
    constructor(a: Swift.Double, b: Swift.Double, c: Swift.Double, d: Swift.Double, tx: Swift.Double, ty: Swift.Double);
    /**
     * Returns a new affine transform.
     * @paramLabel a
     * @paramLabel b
     * @paramLabel c
     * @paramLabel d
     * @paramLabel tx
     * @paramLabel ty
     */
    constructor(a: CoreGraphics.CGFloat, b: CoreGraphics.CGFloat, c: CoreGraphics.CGFloat, d: CoreGraphics.CGFloat, tx: CoreGraphics.CGFloat, ty: CoreGraphics.CGFloat);
}