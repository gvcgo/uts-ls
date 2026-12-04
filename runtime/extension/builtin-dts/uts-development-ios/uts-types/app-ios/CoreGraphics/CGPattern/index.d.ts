import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A 2D pattern to be used for drawing graphics paths.
 */
export class CGPattern{
    /**
     * Returns the type identifier for Core Graphics patterns.
     */
    static typeID: Swift.UInt
    /**
     * Creates a pattern object.
     * @paramLabel info
     * @paramLabel bounds
     * @paramLabel matrix
     * @paramLabel xStep
     * @paramLabel yStep
     * @paramLabel tiling
     * @paramLabel isColored
     * @paramLabel callbacks
     */
    constructor(info: Swift.UnsafeMutableRawPointer, bounds: CoreFoundation.CGRect, matrix: CoreFoundation.CGAffineTransform, xStep: CoreGraphics.CGFloat, yStep: CoreGraphics.CGFloat, tiling: CoreGraphics.CGPatternTiling, isColored: Swift.Bool, callbacks: Swift.UnsafePointer<CoreGraphics.CGPatternCallbacks>);
}