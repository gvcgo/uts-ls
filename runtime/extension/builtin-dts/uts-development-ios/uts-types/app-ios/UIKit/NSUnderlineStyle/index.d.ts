import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants for the underline style and strikethrough style attribute keys.
 */
export class NSUnderlineStyle{
    /**
     * Creates an underline style with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * Draw a single line.
     */
    static single: UIKit.NSUnderlineStyle
    /**
     * Draw a thick line.
     */
    static thick: UIKit.NSUnderlineStyle
    /**
     * Draw a double line.
     */
    static double: UIKit.NSUnderlineStyle
    /**
     * Draw a line of dots.
     */
    static patternDot: UIKit.NSUnderlineStyle
    /**
     * Draw a line of dashes.
     */
    static patternDash: UIKit.NSUnderlineStyle
    /**
     * Draw a line of alternating dashes and dots.
     */
    static patternDashDot: UIKit.NSUnderlineStyle
    /**
     * Draw a line of alternating dashes and two dots.
     */
    static patternDashDotDot: UIKit.NSUnderlineStyle
    /**
     * Draw the line only beneath or through words, not whitespace.
     */
    static byWord: UIKit.NSUnderlineStyle
}