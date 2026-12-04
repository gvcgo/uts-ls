import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A type that represents a page in a PDF document.
 */
export class CGPDFPage{
    /**
     * Returns the document for a page.
     */
    document: CoreGraphics.CGPDFDocument
    /**
     * Returns the page number of the specified PDF page.
     */
    pageNumber: Swift.Int
    /**
     * Returns the rectangle that represents a type of box for a content region or page dimensions of a PDF page.
     * @paramLabel _
     */
    getBoxRect(param1: CoreGraphics.CGPDFBox): CoreFoundation.CGRect;
    /**
     * Returns the rotation angle of a PDF page.
     */
    rotationAngle: Swift.Int32
    /**
     * Returns the affine transform that maps a box to a given rectangle on a PDF page.
     * @paramLabel _
     * @paramLabel rect
     * @paramLabel rotate
     * @paramLabel preserveAspectRatio
     */
    getDrawingTransform(param1: CoreGraphics.CGPDFBox, rect: CoreFoundation.CGRect, rotate: Swift.Int32, preserveAspectRatio: Swift.Bool): CoreFoundation.CGAffineTransform;
    /**
     * Returns the dictionary of a PDF page.
     */
    dictionary: Swift.OpaquePointer
    /**
     * Returns the CFType ID for PDF page objects.
     */
    static typeID: Swift.UInt
}