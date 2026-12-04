import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as PDFKit from 'PDFKit';

/**
 * A 
 object describes a point on a PDF page.
 */
export class PDFDestination extends ObjectiveC.NSObject{
    /**
     * Initializes the destination.
     * @paramLabel page
     * @paramLabel at
     */
    constructor(page: PDFKit.PDFPage, at: CoreFoundation.CGPoint);
    /**
     * Returns the page that the destination refers to.
     */
    page: PDFKit.PDFPage
    /**
     * Returns the point, in page space, that the destination refers to.
     */
    point: CoreFoundation.CGPoint
    zoom: CoreGraphics.CGFloat
    /**
     * Returns a comparison result that indicates the location of the destination in the document, relative to the current position.
     * @paramLabel _
     */
    compare(param1: PDFKit.PDFDestination): Foundation.ComparisonResult;
    /**
     * Initializes the destination.
     */
    constructor();
}