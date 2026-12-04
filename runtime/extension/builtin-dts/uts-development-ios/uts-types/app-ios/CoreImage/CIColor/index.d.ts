import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreImage from 'CoreImage';

/**
 * The component values defining a color in a specific color space.
 */
export class CIColor extends ObjectiveC.NSObject{
    /**
     * Creates a color object using the RGBA color component values specified by a string.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     */
    constructor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat);
    /**
     * Creates a color object using the RGBA color component values specified by a string.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Creates a color object using the RGBA color component values specified by a string.
     * @paramLabel cgColor
     */
    constructor(cgColor: CoreGraphics.CGColor);
    /**
     * Creates a color object using the RGBA color component values specified by a string.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    constructor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color object using the RGBA color component values specified by a string.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     * @paramLabel colorSpace
     */
    constructor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat, colorSpace: CoreGraphics.CGColorSpace);
    /**
     * Creates a color object using the RGBA color component values specified by a string.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel colorSpace
     */
    constructor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, colorSpace: CoreGraphics.CGColorSpace);
    /**
     * Returns the number of color components in the color.
     */
    numberOfComponents: Swift.Int
    /**
     * The color components of the color.
     */
    components: Swift.UnsafePointer<CoreGraphics.CGFloat>
    /**
     * The alpha value of the color.
     */
    alpha: CoreGraphics.CGFloat
    /**
     * The Quartz 2D color space associated with the color.
     */
    colorSpace: CoreGraphics.CGColorSpace
    /**
     * Returns a color object whose RGB values are 
, 
, and 
 and whose alpha value is 
.
     */
    red: CoreGraphics.CGFloat
    /**
     * Returns a color object whose RGB values are 
, 
, and 
 and whose alpha value is 
.
     */
    green: CoreGraphics.CGFloat
    /**
     * Returns a color object whose RGB values are 
, 
, and 
 and whose alpha value is 
.
     */
    blue: CoreGraphics.CGFloat
    /**
     * A formatted string that specifies the components of the color.
     */
    stringRepresentation: Swift.String
    /**
     * Returns a color object whose RGB values are all 
 and whose alpha value is 
.
     */
    static black: CoreImage.CIColor
    /**
     * Returns a color object whose RGB values are all 
 and whose alpha value is 
.
     */
    static white: CoreImage.CIColor
    /**
     * Returns a color object whose RGB values are all 
 and whose alpha value is 
.
     */
    static gray: CoreImage.CIColor
    /**
     * Returns a color object whose RGB values are 
, 
, and 
 and whose alpha value is 
.
     */
    static red: CoreImage.CIColor
    /**
     * Returns a color object whose RGB values are 
, 
, and 
 and whose alpha value is 
.
     */
    static green: CoreImage.CIColor
    /**
     * Returns a color object whose RGB values are 
, 
, and 
 and whose alpha value is 
.
     */
    static blue: CoreImage.CIColor
    /**
     * Returns a color object whose RGB values are 
, 
, and 
 and whose alpha value is 
.
     */
    static cyan: CoreImage.CIColor
    /**
     * Returns a color object whose RGB values are 
, 
, and 
 and whose alpha value is 
.
     */
    static magenta: CoreImage.CIColor
    /**
     * Returns a color object whose RGB values are 
, 
, and 
 and whose alpha value is 
.
     */
    static yellow: CoreImage.CIColor
    /**
     * Returns a color object whose RGB and alpha values are all 
.
     */
    static clear: CoreImage.CIColor
    /**
     * Creates a color object using the RGBA color component values specified by a string.
     */
    constructor();
}