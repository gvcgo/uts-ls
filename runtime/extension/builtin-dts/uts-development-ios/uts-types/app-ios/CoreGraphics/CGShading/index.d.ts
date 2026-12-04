import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A definition for a smooth transition between colors, controlled by a custom function you provide, for drawing radial and axial gradient fills.
 */
export class CGShading{
    /**
     * Returns the Core Foundation type identifier for Core Graphics shading objects.
     */
    static typeID: Swift.UInt
    /**
     * Creates a shading object to use for radial shading.
     * @paramLabel axialSpace
     * @paramLabel start
     * @paramLabel end
     * @paramLabel function
     * @paramLabel extendStart
     * @paramLabel extendEnd
     */
    constructor(axialSpace: CoreGraphics.CGColorSpace, start: CoreFoundation.CGPoint, end: CoreFoundation.CGPoint, _function: CoreGraphics.CGFunction, extendStart: Swift.Bool, extendEnd: Swift.Bool);
    /**
     * Creates a shading object to use for radial shading.
     * @paramLabel radialSpace
     * @paramLabel start
     * @paramLabel startRadius
     * @paramLabel end
     * @paramLabel endRadius
     * @paramLabel function
     * @paramLabel extendStart
     * @paramLabel extendEnd
     */
    constructor(radialSpace: CoreGraphics.CGColorSpace, start: CoreFoundation.CGPoint, startRadius: CoreGraphics.CGFloat, end: CoreFoundation.CGPoint, endRadius: CoreGraphics.CGFloat, _function: CoreGraphics.CGFunction, extendStart: Swift.Bool, extendEnd: Swift.Bool);
}