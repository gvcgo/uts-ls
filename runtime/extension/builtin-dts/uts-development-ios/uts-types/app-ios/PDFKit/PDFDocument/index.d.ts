import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as PDFKit from 'PDFKit';

/**
 * An object that represents PDF data or a PDF file and defines methods for writing, searching, and selecting PDF data.
 */
export class PDFDocument extends ObjectiveC.NSObject{
    /**
     * Initializes a 
 object.
     */
    constructor();
    /**
     * Initializes a 
 object.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Initializes a 
 object.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * The URL for the document.
     */
    documentURL: Foundation.URL
    /**
     * The 
 associated with the 
 object. 
     */
    documentRef: CoreGraphics.CGPDFDocument
    /**
     * A dictionary of document metadata.
     */
    documentAttributes: 
    /**
     * The major version of the document.
     */
    majorVersion: Swift.Int
    /**
     * The minor version of the document.
     */
    minorVersion: Swift.Int
    /**
     * A Boolean value specifying whether the document is encrypted.
     */
    isEncrypted: Swift.Bool
    /**
     * A Boolean value indicating whether the document is locked.
     */
    isLocked: Swift.Bool
    /**
     * Attempts to unlock an encrypted document.
     * @paramLabel withPassword
     */
    unlock(withPassword: Swift.String): Swift.Bool;
    /**
     * A Boolean value indicating whether the document allows printing.
     */
    allowsPrinting: Swift.Bool
    /**
     * A Boolean value indicating whether the document allows copying of content to the Pasteboard.
     */
    allowsCopying: Swift.Bool
    /**
     * A Boolean value indicating whether you can modify the document contents except for document attributes.
     */
    allowsDocumentChanges: Swift.Bool
    /**
     * A Boolean value indicating whether you can manage a document by inserting, deleting, and rotating pages.
     */
    allowsDocumentAssembly: Swift.Bool
    /**
     * A Boolean value indicating whether you can extract content from the document, but only for the purpose of accessibility.
     */
    allowsContentAccessibility: Swift.Bool
    /**
     * A Boolean value indicating whether you can create or modify document annotations, including form field entries.
     */
    allowsCommenting: Swift.Bool
    /**
     * A Boolean value indicating whether you can modify form field entries even if you can't edit document annotations.
     */
    allowsFormFieldEntry: Swift.Bool
    accessPermissions: PDFKit.PDFAccessPermissions
    /**
     * The permissions status of the PDF document.
     */
    permissionsStatus: PDFKit.PDFDocumentPermissions
    /**
     * A string representing the textual content for the entire document.
     */
    string: Swift.String
    /**
     * The object acting as the delegate for the 
 object.
     */
    delegate: PDFKit.PDFDocumentDelegate
    /**
     * Returns a representation of the document as an 
 object with additional options applied, such as filters. 
     */
    dataRepresentation(): Foundation.Data;
    /**
     * Returns a representation of the document as an 
 object with additional options applied, such as filters. 
     * @paramLabel options
     */
    dataRepresentation(options: ): Foundation.Data;
    /**
     * Writes the document to the specified URL with the specified options.
     * @paramLabel toFile
     */
    write(toFile: Swift.String): Swift.Bool;
    /**
     * Writes the document to the specified URL with the specified options.
     * @paramLabel toFile
     * @paramLabel withOptions
     */
    write(toFile: Swift.String, withOptions: ): Swift.Bool;
    /**
     * Writes the document to the specified URL with the specified options.
     * @paramLabel to
     */
    write(to: Foundation.URL): Swift.Bool;
    /**
     * Writes the document to the specified URL with the specified options.
     * @paramLabel to
     * @paramLabel withOptions
     */
    write(to: Foundation.URL, withOptions: ): Swift.Bool;
    /**
     * The document’s root outline to a PDF outline object.
     */
    outlineRoot: PDFKit.PDFOutline
    /**
     * Returns the most likely parent PDF outline object for the selection.
     * @paramLabel for
     */
    outlineItem(_for: PDFKit.PDFSelection): PDFKit.PDFOutline;
    /**
     * The number of pages in the document.
     */
    pageCount: Swift.Int
    /**
     * Returns the page at the specified index number.
     * @paramLabel at
     */
    page(at: Swift.Int): PDFKit.PDFPage;
    /**
     * Gets the index number for the specified page.
     * @paramLabel for
     */
    index(_for: PDFKit.PDFPage): Swift.Int;
    /**
     * Inserts a page at the specified index point.
     * @paramLabel _
     * @paramLabel at
     */
    insert(param1: PDFKit.PDFPage, at: Swift.Int): void;
    /**
     * Removes the page at the specified index point.
     * @paramLabel at
     */
    removePage(at: Swift.Int): void;
    /**
     * Swaps one page with another.
     * @paramLabel at
     * @paramLabel withPageAt
     */
    exchangePage(at: Swift.Int, withPageAt: Swift.Int): void;
    /**
     * The class that is allocated and initialized when page objects are created for the document.
     */
    pageClass: Swift.AnyObject.Type
    /**
     * Synchronously finds the next occurance of a string after the specified selection (or before the selection if you specified 
 as a search option. 
     * @paramLabel _
     * @paramLabel withOptions
     */
    findString(param1: Swift.String, withOptions: Foundation.NSString.CompareOptions): PDFKit.PDFSelection[];
    /**
     * Asynchronously finds all instances of the specified string in the document.
     * @paramLabel _
     * @paramLabel withOptions
     */
    beginFindString(param1: Swift.String, withOptions: Foundation.NSString.CompareOptions): void;
    /**
     * Asynchronously finds all instances of the specified array of strings in the document.
     * @paramLabel _
     * @paramLabel withOptions
     */
    beginFindStrings(param1: Swift.String[], withOptions: Foundation.NSString.CompareOptions): void;
    /**
     * Synchronously finds the next occurance of a string after the specified selection (or before the selection if you specified 
 as a search option. 
     * @paramLabel _
     * @paramLabel fromSelection
     * @paramLabel withOptions
     */
    findString(param1: Swift.String, fromSelection: PDFKit.PDFSelection, withOptions: Foundation.NSString.CompareOptions): PDFKit.PDFSelection;
    /**
     * Returns a Boolean value indicating whether an asynchronous find operation is in progress.
     */
    isFinding: Swift.Bool
    /**
     * Cancels a search initiated with 
.
     */
    cancelFindString(): void;
    /**
     * Returns a selection representing the textual content of the entire document.
     */
    selectionForEntireDocument: PDFKit.PDFSelection
    /**
     * Returns the specified selection based on starting and ending points.
     * @paramLabel from
     * @paramLabel at
     * @paramLabel to
     * @paramLabel at
     */
    selection(from: PDFKit.PDFPage, at: CoreFoundation.CGPoint, to: PDFKit.PDFPage, at: CoreFoundation.CGPoint): PDFKit.PDFSelection;
    /**
     * Returns the specified selection based on starting and ending points.
     * @paramLabel from
     * @paramLabel atCharacterIndex
     * @paramLabel to
     * @paramLabel atCharacterIndex
     */
    selection(from: PDFKit.PDFPage, atCharacterIndex: Swift.Int, to: PDFKit.PDFPage, atCharacterIndex: Swift.Int): PDFKit.PDFSelection;
}