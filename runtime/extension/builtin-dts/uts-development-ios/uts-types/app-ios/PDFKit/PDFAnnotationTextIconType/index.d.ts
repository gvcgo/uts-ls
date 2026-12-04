import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * Constants for icon type values in text annotation property dictionaries.
 */
export class PDFAnnotationTextIconType{
    /**
     * Creates a text icon type using the specified raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An icon that represents a comment.
     */
    static comment: PDFKit.PDFAnnotationTextIconType
    /**
     * An icon that represents a key.
     */
    static key: PDFKit.PDFAnnotationTextIconType
    /**
     * An icon that represents a note.
     */
    static note: PDFKit.PDFAnnotationTextIconType
    /**
     * An icon that indicates help information is available.
     */
    static help: PDFKit.PDFAnnotationTextIconType
    /**
     * An icon that represents a new paragraph.
     */
    static newParagraph: PDFKit.PDFAnnotationTextIconType
    /**
     * An icon that represents a paragraph.
     */
    static paragraph: PDFKit.PDFAnnotationTextIconType
    /**
     * An icon that represents an insertion command.
     */
    static insert: PDFKit.PDFAnnotationTextIconType
}