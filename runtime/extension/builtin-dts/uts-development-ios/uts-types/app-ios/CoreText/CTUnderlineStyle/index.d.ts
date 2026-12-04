import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * Underline style specifiers.
 */
export class CTUnderlineStyle{
    /**
     * Creates an underline style structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int32);
    rawValue: Swift.Int32
    /**
     * A specifier that indicates to draw an underline consisting of a single line.
     */
    static single: CoreText.CTUnderlineStyle
    /**
     * A specifier that indicates to draw an underline consisting of a thick line.
     */
    static thick: CoreText.CTUnderlineStyle
    /**
     * A specifier that indicates to draw an underline consisting of a double line.
     */
    static double: CoreText.CTUnderlineStyle
}