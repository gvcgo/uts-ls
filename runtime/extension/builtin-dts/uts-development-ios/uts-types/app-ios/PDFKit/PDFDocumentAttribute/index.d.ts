import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * A structure that specifies document attributes.
 */
export class PDFDocumentAttribute{
    /**
     * Initialize a 
 structure.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An optional text string containing the title of the document.
     */
    static titleAttribute: PDFKit.PDFDocumentAttribute
    /**
     * An optional text string containing the name of the author of the document.
     */
    static authorAttribute: PDFKit.PDFDocumentAttribute
    /**
     * An optional text string containing a description of the subject of the document.
     */
    static subjectAttribute: PDFKit.PDFDocumentAttribute
    /**
     * An optional text string containing the name of the application that created the document content.
     */
    static creatorAttribute: PDFKit.PDFDocumentAttribute
    /**
     * An optional text string containing the name of the application that produced the PDF data for the document.
     */
    static producerAttribute: PDFKit.PDFDocumentAttribute
    /**
     * An optional text string containing the document’s creation date.
     */
    static creationDateAttribute: PDFKit.PDFDocumentAttribute
    /**
     * An optional text string containing the document’s last-modified date.
     */
    static modificationDateAttribute: PDFKit.PDFDocumentAttribute
    /**
     * An optional array of text strings containing keywords for the document.
     */
    static keywordsAttribute: PDFKit.PDFDocumentAttribute
}