import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A set of components that define a color, with a color space specifying how to interpret them.
 */
export class CGColor{
    /**
     * Creates a color using a list of intensity values (including alpha), a pattern color space, and a pattern.
     * @paramLabel colorSpace
     * @paramLabel components
     */
    constructor(colorSpace: CoreGraphics.CGColorSpace, components: Swift.UnsafePointer<CoreGraphics.CGFloat>);
    /**
     * Creates a color using a list of intensity values (including alpha), a pattern color space, and a pattern.
     * @paramLabel gray
     * @paramLabel alpha
     */
    constructor(gray: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color using a list of intensity values (including alpha), a pattern color space, and a pattern.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    constructor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color using a list of intensity values (including alpha), a pattern color space, and a pattern.
     * @paramLabel genericCMYKCyan
     * @paramLabel magenta
     * @paramLabel yellow
     * @paramLabel black
     * @paramLabel alpha
     */
    constructor(genericCMYKCyan: CoreGraphics.CGFloat, magenta: CoreGraphics.CGFloat, yellow: CoreGraphics.CGFloat, black: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color using a list of intensity values (including alpha), a pattern color space, and a pattern.
     * @paramLabel genericGrayGamma2_2Gray
     * @paramLabel alpha
     */
    constructor(genericGrayGamma2_2Gray: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color using a list of intensity values (including alpha), a pattern color space, and a pattern.
     * @paramLabel srgbRed
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    constructor(srgbRed: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color using a list of intensity values (including alpha), a pattern color space, and a pattern.
     * @paramLabel patternSpace
     * @paramLabel pattern
     * @paramLabel components
     */
    constructor(patternSpace: CoreGraphics.CGColorSpace, pattern: CoreGraphics.CGPattern, components: Swift.UnsafePointer<CoreGraphics.CGFloat>);
    /**
     * Creates a copy of an existing color, substituting a new alpha value.
     */
    copy(): CoreGraphics.CGColor;
    /**
     * Creates a copy of an existing color, substituting a new alpha value.
     * @paramLabel alpha
     */
    copy(alpha: CoreGraphics.CGFloat): CoreGraphics.CGColor;
    /**
     * Creates a new color in a different color space that matches the provided color.
     * @paramLabel to
     * @paramLabel intent
     * @paramLabel options
     */
    converted(to: CoreGraphics.CGColorSpace, intent: CoreGraphics.CGColorRenderingIntent, options: CoreFoundation.CFDictionary): CoreGraphics.CGColor;
    /**
     * Returns the number of color components (including alpha) associated with a color.
     */
    numberOfComponents: Swift.Int
    /**
     * Returns the value of the alpha component associated with a color.
     */
    alpha: CoreGraphics.CGFloat
    /**
     * Returns the color space associated with a color.
     */
    colorSpace: CoreGraphics.CGColorSpace
    /**
     * Returns the pattern associated with a color in a pattern color space.
     */
    pattern: CoreGraphics.CGPattern
    /**
     * Returns the Core Foundation type identifier for a color data type.
     */
    static typeID: Swift.UInt
    /**
     * An option for whether to apply black point compensation when converting between color profiles.
     */
    static conversionBlackPointCompensation: CoreFoundation.CFString
    static conversionTRCSize: CoreFoundation.CFString
    /**
     * Returns the values of the color components (including alpha) associated with a color.
     */
    components: CoreGraphics.CGFloat[]
}