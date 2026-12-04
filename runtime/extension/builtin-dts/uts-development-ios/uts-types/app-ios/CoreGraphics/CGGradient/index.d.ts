import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A definition for a smooth transition between colors for drawing radial and axial gradient fills.
 */
export class CGGradient{
    /**
     * Returns the Core Foundation type identifier for CGGradient objects.
     */
    static typeID: Swift.UInt
    /**
     * Creates a gradient object from a color space and the provided color objects and locations.
     * @paramLabel colorSpace
     * @paramLabel colorComponents
     * @paramLabel locations
     * @paramLabel count
     */
    constructor(colorSpace: CoreGraphics.CGColorSpace, colorComponents: Swift.UnsafePointer<CoreGraphics.CGFloat>, locations: Swift.UnsafePointer<CoreGraphics.CGFloat>, count: Swift.Int);
    /**
     * Creates a gradient object from a color space and the provided color objects and locations.
     * @paramLabel colorsSpace
     * @paramLabel colors
     * @paramLabel locations
     */
    constructor(colorsSpace: CoreGraphics.CGColorSpace, colors: CoreFoundation.CFArray, locations: Swift.UnsafePointer<CoreGraphics.CGFloat>);
}