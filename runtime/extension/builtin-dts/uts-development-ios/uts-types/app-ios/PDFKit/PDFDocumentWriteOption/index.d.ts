import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * A structure that specifies file writing options for a document.
 */
export class PDFDocumentWriteOption{
    /**
     * Initialize a 
 structure. 
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An 
object for the owner's password which is required for encryption.
     */
    static ownerPasswordOption: PDFKit.PDFDocumentWriteOption
    /**
     * An 
 object for the user's password which is optional for encryption.
     */
    static userPasswordOption: PDFKit.PDFDocumentWriteOption
    static accessPermissionsOption: PDFKit.PDFDocumentWriteOption
    static burnInAnnotationsOption: PDFKit.PDFDocumentWriteOption
    static saveTextFromOCROption: PDFKit.PDFDocumentWriteOption
}