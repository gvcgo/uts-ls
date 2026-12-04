export * from "./Width"
export * from "./Weight"
export * from "./TextStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that provides access to the font’s characteristics.
 */
export class UIFont extends ObjectiveC.NSObject{
    /**
     * Returns an instance of the system font for the appropriate text style and traits. 
     * @paramLabel forTextStyle
     */
    static preferredFont(forTextStyle: UIKit.UIFont.TextStyle): UIKit.UIFont;
    /**
     * Returns an instance of the system font for the appropriate text style and traits. 
     * @paramLabel forTextStyle
     * @paramLabel compatibleWith
     */
    static preferredFont(forTextStyle: UIKit.UIFont.TextStyle, compatibleWith: UIKit.UITraitCollection): UIKit.UIFont;
    /**
     * Returns a font that matches the specified font descriptor.
     * @paramLabel name
     * @paramLabel size
     */
    constructor(name: Swift.String, size: CoreGraphics.CGFloat);
    /**
     * Returns an array of font family names available on the system.
     */
    static familyNames: Swift.String[]
    /**
     * Returns an array of font names available in a particular font family. 
     * @paramLabel forFamilyName
     */
    static fontNames(forFamilyName: Swift.String): Swift.String[];
    /**
     * Returns the font object for standard interface items in the specified size and weight.
     * @paramLabel ofSize
     */
    static systemFont(ofSize: CoreGraphics.CGFloat): UIKit.UIFont;
    /**
     * Returns the font object for standard interface items in boldface type in the specified size.
     * @paramLabel ofSize
     */
    static boldSystemFont(ofSize: CoreGraphics.CGFloat): UIKit.UIFont;
    /**
     * Returns the font object for standard interface items in italic type in the specified size.
     * @paramLabel ofSize
     */
    static italicSystemFont(ofSize: CoreGraphics.CGFloat): UIKit.UIFont;
    /**
     * Returns the font object for standard interface items in the specified size and weight.
     * @paramLabel ofSize
     * @paramLabel weight
     */
    static systemFont(ofSize: CoreGraphics.CGFloat, weight: UIKit.UIFont.Weight): UIKit.UIFont;
    /**
     * Returns the standard system font with all digits of consistent width. 
     * @paramLabel ofSize
     * @paramLabel weight
     */
    static monospacedDigitSystemFont(ofSize: CoreGraphics.CGFloat, weight: UIKit.UIFont.Weight): UIKit.UIFont;
    /**
     * Returns the font object for standard interface items in the specified size and weight.
     * @paramLabel ofSize
     * @paramLabel weight
     * @paramLabel width
     */
    static systemFont(ofSize: CoreGraphics.CGFloat, weight: UIKit.UIFont.Weight, width: UIKit.UIFont.Width): UIKit.UIFont;
    /**
     * Returns the fixed-width font for standard interface text in the specified size.
     * @paramLabel ofSize
     * @paramLabel weight
     */
    static monospacedSystemFont(ofSize: CoreGraphics.CGFloat, weight: UIKit.UIFont.Weight): UIKit.UIFont;
    /**
     * The font family name.
     */
    familyName: Swift.String
    /**
     * The font face name. 
     */
    fontName: Swift.String
    /**
     * The font’s point size, or the effective vertical point size for a font with a nonstandard matrix.
     */
    pointSize: CoreGraphics.CGFloat
    /**
     * The top y-coordinate, offset from the baseline, of the font’s longest ascender.
     */
    ascender: CoreGraphics.CGFloat
    /**
     * The bottom y-coordinate, offset from the baseline, of the font’s longest descender.
     */
    descender: CoreGraphics.CGFloat
    /**
     * The font’s cap height information.
     */
    capHeight: CoreGraphics.CGFloat
    /**
     * The x-height of the font.
     */
    xHeight: CoreGraphics.CGFloat
    /**
     * The height, in points, of text lines.
     */
    lineHeight: CoreGraphics.CGFloat
    /**
     * The font’s leading information.
     */
    leading: CoreGraphics.CGFloat
    /**
     * Returns a font object that is the same as the font, but has the specified size.
     * @paramLabel _
     */
    withSize(param1: CoreGraphics.CGFloat): UIKit.UIFont;
    /**
     * Returns a font that matches the specified font descriptor.
     * @paramLabel descriptor
     * @paramLabel size
     */
    constructor(descriptor: UIKit.UIFontDescriptor, size: CoreGraphics.CGFloat);
    /**
     * A font descriptor for the font.
     */
    fontDescriptor: UIKit.UIFontDescriptor
    /**
     * Returns a font that matches the specified font descriptor.
     */
    constructor();
    /**
     * The standard font size, in points, for labels.
     */
    static labelFontSize: CoreGraphics.CGFloat
    /**
     * The standard font size, in points, for buttons.
     */
    static buttonFontSize: CoreGraphics.CGFloat
    /**
     * The size, in points, of the standard small system font.
     */
    static smallSystemFontSize: CoreGraphics.CGFloat
    /**
     * The size, in points, of the standard system font.
     */
    static systemFontSize: CoreGraphics.CGFloat
}