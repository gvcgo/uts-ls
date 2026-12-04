import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * Options for getting the bounds of a line of text.
 */
export class CTLineBoundsOptions{
    /**
     * Creates a line bound options enumeration with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option to exclude typographic leading.
     */
    static excludeTypographicLeading: CoreText.CTLineBoundsOptions
    /**
     * An option to ignore cross-stream shifts due to positioning, such as kerning or baseline alignment.
     */
    static excludeTypographicShifts: CoreText.CTLineBoundsOptions
    /**
     * An option to enable hanging punctuation.
     */
    static useHangingPunctuation: CoreText.CTLineBoundsOptions
    /**
     * An option to use glyph path bounds rather than the default typographic bounds.
     */
    static useGlyphPathBounds: CoreText.CTLineBoundsOptions
    /**
     * An option to use optical bounds.
     */
    static useOpticalBounds: CoreText.CTLineBoundsOptions
    /**
     * An option to include additional space based on common glyph sequences for various languages.
     */
    static includeLanguageExtents: CoreText.CTLineBoundsOptions
}