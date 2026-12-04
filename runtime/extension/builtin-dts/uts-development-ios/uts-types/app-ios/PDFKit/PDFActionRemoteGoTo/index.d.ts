import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * 
, a subclass of 
, defines methods for getting and setting the destination of a go-to action that targets another document.
 */
export class PDFActionRemoteGoTo extends PDFKit.PDFAction{
    /**
     * Initializes the remote go-to action with the specified page index, point, and document URL.
     * @paramLabel pageIndex
     * @paramLabel at
     * @paramLabel fileURL
     */
    constructor(pageIndex: Swift.Int, at: CoreFoundation.CGPoint, fileURL: Foundation.URL);
    /**
     * Returns the zero-based page index referenced by the remote go-to action.
     */
    pageIndex: Swift.Int
    /**
     * Sets the point, in page space, on the page referenced by the remote go-to action.
     */
    point: CoreFoundation.CGPoint
    /**
     * Returns the URL of the document referenced by the remote go-to action.
     */
    url: Foundation.URL
    /**
     * Initializes the remote go-to action with the specified page index, point, and document URL.
     */
    constructor();
}