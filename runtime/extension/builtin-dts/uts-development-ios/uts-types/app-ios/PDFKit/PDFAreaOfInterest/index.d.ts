import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * The mouse position over PDF view areas. 
 */
export class PDFAreaOfInterest{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * The mouse is over a page.
     */
    static pageArea: PDFKit.PDFAreaOfInterest
    /**
     * The mouse is over text.
     */
    static textArea: PDFKit.PDFAreaOfInterest
    /**
     * The mouse is over an annotation.
     */
    static annotationArea: PDFKit.PDFAreaOfInterest
    /**
     * The mouse is over a link.
     */
    static linkArea: PDFKit.PDFAreaOfInterest
    /**
     * The mouse is over a control.
     */
    static controlArea: PDFKit.PDFAreaOfInterest
    /**
     * The mouse is over a text field.
     */
    static textFieldArea: PDFKit.PDFAreaOfInterest
    /**
     * The mouse is over an icon.
     */
    static iconArea: PDFKit.PDFAreaOfInterest
    /**
     * The mouse is over a popup menu. 
     */
    static popupArea: PDFKit.PDFAreaOfInterest
    /**
     * The mouse is over an image.
     */
    static imageArea: PDFKit.PDFAreaOfInterest
    static anyArea: PDFKit.PDFAreaOfInterest
}