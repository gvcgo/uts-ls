import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * Underline style modifiers.
 */
export class CTUnderlineStyleModifiers{
    /**
     * Creates an underline style modifiers structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int32);
    rawValue: Swift.Int32
    /**
     * A modifier that indicates to draw a solid underline.
     */
    static patternSolid: CoreText.CTUnderlineStyleModifiers
    /**
     * A modifier that indicates to draw an underline using a pattern of dots.
     */
    static patternDot: CoreText.CTUnderlineStyleModifiers
    /**
     * A modifier that indicates to draw an underline using a pattern of dashes.
     */
    static patternDash: CoreText.CTUnderlineStyleModifiers
    /**
     * A modifier that indicates to draw an underline using a pattern of alternating dashes and dots.
     */
    static patternDashDot: CoreText.CTUnderlineStyleModifiers
    /**
     * A modifier that indicates to draw an underline using a pattern of a dash followed by two dots.
     */
    static patternDashDotDot: CoreText.CTUnderlineStyleModifiers
}