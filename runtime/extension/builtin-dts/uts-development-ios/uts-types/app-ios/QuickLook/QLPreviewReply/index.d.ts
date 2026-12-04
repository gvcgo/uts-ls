import * as ObjectiveC from 'ObjectiveC';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as PDFKit from 'PDFKit';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as QuickLook from 'QuickLook';
import * as Swift from 'Swift';

/**
 * The class you create when providing a data-based Quick Look preview extension.
 */
export class QLPreviewReply extends ObjectiveC.NSObject{
    /**
     * The attachments for a preview reply that provide additional data for the system to display the preview.
     */
    attachments: 
    /**
     * The title for the system to display with the preview.
     */
    title: Swift.String
    /**
     * Creates a preview reply of a specified size by drawing into a CoreGraphics context.
     * @paramLabel fileURL
     */
    constructor(fileURL: Foundation.URL);
    /**
     * Creates a preview reply of a specified size by drawing into a CoreGraphics context.
     */
    constructor();
    stringEncoding: Swift.String.Encoding
    /**
     * Creates a preview reply of a specified size by drawing into a CoreGraphics context.
     * @paramLabel contextSize
     * @paramLabel isBitmap
     * @paramLabel drawUsing
     */
    constructor(contextSize: CoreFoundation.CGSize, isBitmap: Swift.Bool, drawUsing: (param0: [CoreGraphics.CGContext, QuickLook.QLPreviewReply])=> void);
    /**
     * Creates a preview reply of a specified size by drawing into a CoreGraphics context.
     * @paramLabel forPDFWithPageSize
     * @paramLabel createDocumentUsing
     */
    constructor(forPDFWithPageSize: CoreFoundation.CGSize, createDocumentUsing: (param0: (QuickLook.QLPreviewReply))=> PDFKit.PDFDocument);
    /**
     * Creates a preview reply of a specified size by drawing into a CoreGraphics context.
     * @paramLabel dataOfContentType
     * @paramLabel contentSize
     * @paramLabel createDataUsing
     */
    constructor(dataOfContentType: UniformTypeIdentifiers.UTType, contentSize: CoreFoundation.CGSize, createDataUsing: (param0: (QuickLook.QLPreviewReply))=> Foundation.Data);
}