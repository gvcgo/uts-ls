import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

/**
 * An affine transformation matrix for use in drawing 2D graphics.
 */
export class CGAffineTransform{
    constructor();
    /**
     * @paramLabel a
     * @paramLabel b
     * @paramLabel c
     * @paramLabel d
     * @paramLabel tx
     * @paramLabel ty
     */
    constructor(a: Swift.Double, b: Swift.Double, c: Swift.Double, d: Swift.Double, tx: Swift.Double, ty: Swift.Double);
}