import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

export class PDFAnnotationHighlightingMode{
    /**
     * Creates a highlight mode using the specified raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A highlight mode that doesn’t change the appearance of the annotation.
     */
    static none: PDFKit.PDFAnnotationHighlightingMode
    /**
     * A highlight mode that inverts the content of the annotation.
     */
    static invert: PDFKit.PDFAnnotationHighlightingMode
    /**
     * A highlight mode that inverts the annotation’s border.
     */
    static outline: PDFKit.PDFAnnotationHighlightingMode
    /**
     * A highlight mode that renders a pressed appearance for the annotation.
     */
    static push: PDFKit.PDFAnnotationHighlightingMode
}