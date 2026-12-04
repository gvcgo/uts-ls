import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

export class PDFAnnotationLineEndingStyle{
    /**
     * Creates a line-ending style using the specified raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static none: PDFKit.PDFAnnotationLineEndingStyle
    /**
     * A style that displays a square line ending and fills it with the annotation’s interior color.
     */
    static square: PDFKit.PDFAnnotationLineEndingStyle
    /**
     * A style that displays a circle line ending and fills it with the annotation’s interior color.
     */
    static circle: PDFKit.PDFAnnotationLineEndingStyle
    static diamond: PDFKit.PDFAnnotationLineEndingStyle
    /**
     * A style that displays an open arrowhead line ending.
     */
    static openArrow: PDFKit.PDFAnnotationLineEndingStyle
    /**
     * A style that displays a closed arrowhead line ending and fills it with the annotation’s interior color.
     */
    static closedArrow: PDFKit.PDFAnnotationLineEndingStyle
}