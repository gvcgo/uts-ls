import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * The stylistic class values of the font.
 */
export class CTFontStylisticClass{
    /**
     * Creates a stylistic class structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * A font style based on the Latin printing style of the 15th to 17th century.
     */
    static classOldStyleSerifs: CoreText.CTFontStylisticClass
    /**
     * A font style based on the Latin printing style of the 18th to 19th century.
     */
    static classTransitionalSerifs: CoreText.CTFontStylisticClass
    /**
     * A font style based on the Latin printing style of the 20th century.
     */
    static classModernSerifs: CoreText.CTFontStylisticClass
    /**
     * A font style variation of the Oldstyle Serifs and the Transitional Serifs.
     */
    static classClarendonSerifs: CoreText.CTFontStylisticClass
    /**
     * A font style characterized by serifs with a square transition between the strokes and the serifs (no brackets).
     */
    static classSlabSerifs: CoreText.CTFontStylisticClass
    /**
     * A font style that includes serifs but expresses a design freedom that doesn’t generally fit within the other serif design classifications.
     */
    static classFreeformSerifs: CoreText.CTFontStylisticClass
    /**
     * A font style that includes most basic letter forms (excluding Scripts and Ornamentals) that do not have serifs on the strokes.
     */
    static classSansSerif: CoreText.CTFontStylisticClass
    /**
     * A font style that includes highly decorated or stylized character shapes such as those typically used in headlines.
     */
    static classOrnamentals: CoreText.CTFontStylisticClass
    /**
     * A font style among those typefaces designed to simulate handwriting.
     */
    static classScripts: CoreText.CTFontStylisticClass
    /**
     * A generally design-independent font style.
     */
    static classSymbolic: CoreText.CTFontStylisticClass
    /**
     * The font’s style is based on the Latin printing style of the 15th to 17th century.
     */
    static oldStyleSerifsClass: CoreText.CTFontStylisticClass
    /**
     * The font’s style is based on the Latin printing style of the 18th to 19th century.
     */
    static transitionalSerifsClass: CoreText.CTFontStylisticClass
    /**
     * The font’s style is based on the Latin printing style of the 20th century.
     */
    static modernSerifsClass: CoreText.CTFontStylisticClass
    /**
     * The font’s style is a variation of the Oldstyle Serifs and the Transitional Serifs.
     */
    static clarendonSerifsClass: CoreText.CTFontStylisticClass
    /**
     * The font’s style is characterized by serifs with a square transition between the strokes and the serifs (no brackets).
     */
    static slabSerifsClass: CoreText.CTFontStylisticClass
    /**
     * The font’s style includes serifs but expresses a design freedom that doesn’t generally fit within the other serif design classifications.
     */
    static freeformSerifsClass: CoreText.CTFontStylisticClass
    /**
     * The font’s style includes most basic letter forms (excluding Scripts and Ornamentals) that do not have serifs on the strokes.
     */
    static sansSerifClass: CoreText.CTFontStylisticClass
    /**
     * The font’s style includes highly decorated or stylized character shapes such as those typically used in headlines.
     */
    static ornamentalsClass: CoreText.CTFontStylisticClass
    /**
     * The font’s style is among those typefaces designed to simulate handwriting.
     */
    static scriptsClass: CoreText.CTFontStylisticClass
    /**
     * The font’s style is generally design independent.
     */
    static symbolicClass: CoreText.CTFontStylisticClass
}