import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';
import * as Foundation from 'Foundation';

/**
 * The delegate for the 
 object.
 */
export interface PDFDocumentDelegate<PDFDocumentDelegate> extends NSObjectProtocol{
    /**
     * Called when the 
 notification is posted.
     * @paramLabel _
     */
    documentDidUnlock<PDFDocumentDelegate>(param1: Foundation.Notification): void;
    /**
     * Called when the 
 notification is posted. 
     * @paramLabel _
     */
    documentDidBeginDocumentFind<PDFDocumentDelegate>(param1: Foundation.Notification): void;
    /**
     * Called when the 
 notification is posted.
     * @paramLabel _
     */
    documentDidEndDocumentFind<PDFDocumentDelegate>(param1: Foundation.Notification): void;
    /**
     * Called when the 
 notification is posted.
     * @paramLabel _
     */
    documentDidBeginPageFind<PDFDocumentDelegate>(param1: Foundation.Notification): void;
    /**
     * Called when the 
 notification is posted. 
     * @paramLabel _
     */
    documentDidEndPageFind<PDFDocumentDelegate>(param1: Foundation.Notification): void;
    /**
     * Called when the 
 notification is posted.
     * @paramLabel _
     */
    documentDidFindMatch<PDFDocumentDelegate>(param1: Foundation.Notification): void;
    /**
     * Called for every match found during a find operation.
     * @paramLabel _
     */
    didMatchString<PDFDocumentDelegate>(param1: PDFKit.PDFSelection): void;
    /**
     * Returns a 
 subclass for a page object. 
     */
    classForPage<PDFDocumentDelegate>(): Swift.AnyObject.Type;
    /**
     * @paramLabel forAnnotationType
     */
    class<PDFDocumentDelegate>(forAnnotationType: Swift.String): Swift.AnyObject.Type;
}