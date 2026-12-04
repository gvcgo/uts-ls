import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * Keys to control a widget’s appearance.
 */
export class PDFAppearanceCharacteristicsKey{
    /**
     * Creates an appearance characteristic key using the specified raw string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The background color of the widget annotation.
     */
    static backgroundColor: PDFKit.PDFAppearanceCharacteristicsKey
    /**
     * The border color of the widget annotation.
     */
    static borderColor: PDFKit.PDFAppearanceCharacteristicsKey
    /**
     * The number of degrees, in multiples of 90, that the widget annotation rotates counterclockwise relative to the page.
     */
    static rotation: PDFKit.PDFAppearanceCharacteristicsKey
    /**
     * The text that the button widget annotation displays when the user isn’t interacting with it.
     */
    static caption: PDFKit.PDFAppearanceCharacteristicsKey
    /**
     * The text that the button widget annotation displays when the user hovers the pointer over it.
     */
    static rolloverCaption: PDFKit.PDFAppearanceCharacteristicsKey
    /**
     * The text that the button widget annotation displays when the user holds down on it.
     */
    static downCaption: PDFKit.PDFAppearanceCharacteristicsKey
}