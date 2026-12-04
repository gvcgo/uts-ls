import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure for values that represent an affine transformation.
 */
export class vImage_AffineTransform{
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
    constructor(a: Swift.Float, b: Swift.Float, c: Swift.Float, d: Swift.Float, tx: Swift.Float, ty: Swift.Float);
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