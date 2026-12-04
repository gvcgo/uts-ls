import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * Options for font creation and descriptor matching. 
 */
export class CTFontOptions{
    /**
     * Creates a font options structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Prevents automatic font activation.
     */
    static preventAutoActivation: CoreText.CTFontOptions
    static preventAutoDownload: CoreText.CTFontOptions
    /**
     * Font matching prefers to match Apple system fonts.
     */
    static preferSystemFont: CoreText.CTFontOptions
}