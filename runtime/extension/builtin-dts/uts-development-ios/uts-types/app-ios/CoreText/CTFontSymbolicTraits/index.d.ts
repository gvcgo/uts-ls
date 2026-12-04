import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * The symbolic representation of stylistic font attributes.
 */
export class CTFontSymbolicTraits{
    /**
     * Creates a symbolic traits structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * The font typestyle is italic.
     */
    static traitItalic: CoreText.CTFontSymbolicTraits
    /**
     * The font typestyle is boldface.
     */
    static traitBold: CoreText.CTFontSymbolicTraits
    /**
     * The font typestyle is expanded.
     */
    static traitExpanded: CoreText.CTFontSymbolicTraits
    /**
     * The font typestyle is condensed.
     */
    static traitCondensed: CoreText.CTFontSymbolicTraits
    /**
     * The font uses fixed-pitch glyphs if available.
     */
    static traitMonoSpace: CoreText.CTFontSymbolicTraits
    /**
     * The font uses vertical glyph variants and metrics.
     */
    static traitVertical: CoreText.CTFontSymbolicTraits
    /**
     * The font synthesizes appropriate attributes for user interface rendering, such as control titles, if necessary.
     */
    static traitUIOptimized: CoreText.CTFontSymbolicTraits
    /**
     * The font contains color glyphs.
     */
    static traitColorGlyphs: CoreText.CTFontSymbolicTraits
    /**
     * The font is in Composite Font Reference format.
     */
    static traitComposite: CoreText.CTFontSymbolicTraits
    /**
     * Mask for the font class.
     */
    static traitClassMask: CoreText.CTFontSymbolicTraits
    /**
     * The font typestyle is italic.
     */
    static italicTrait: CoreText.CTFontSymbolicTraits
    /**
     * The font typestyle is boldface.
     */
    static boldTrait: CoreText.CTFontSymbolicTraits
    /**
     * The font typestyle is expanded.
     */
    static expandedTrait: CoreText.CTFontSymbolicTraits
    /**
     * The font typestyle is condensed.
     */
    static condensedTrait: CoreText.CTFontSymbolicTraits
    /**
     * The font uses fixed-pitch glyphs if available.
     */
    static monoSpaceTrait: CoreText.CTFontSymbolicTraits
    /**
     * The font uses vertical glyph variants and metrics.
     */
    static verticalTrait: CoreText.CTFontSymbolicTraits
    /**
     * The font synthesizes appropriate attributes for user interface rendering, such as control titles, if necessary.
     */
    static uiOptimizedTrait: CoreText.CTFontSymbolicTraits
    /**
     * The font contains color glyphs.
     */
    static colorGlyphsTrait: CoreText.CTFontSymbolicTraits
    /**
     * The font is in Composite Font Reference format.
     */
    static compositeTrait: CoreText.CTFontSymbolicTraits
    /**
     * Mask for the font class.
     */
    static classMaskTrait: CoreText.CTFontSymbolicTraits
}