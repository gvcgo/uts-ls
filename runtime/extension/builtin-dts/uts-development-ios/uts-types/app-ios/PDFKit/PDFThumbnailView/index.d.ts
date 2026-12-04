import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as PDFKit from 'PDFKit';

/**
 * An object that contains a set of thumbnails, each of which represents a page in a PDF document.
 */
export class PDFThumbnailView extends UIKit.UIView{
    /**
     * Returns the 
 object associated with the thumbnail view.
     */
    pdfView: PDFKit.PDFView
    /**
     * Returns the color used in the background of the thumbnail view.
     */
    backgroundColor: UIKit.UIColor
    /**
     * Returns an array of PDF pages that correspond to the selected thumbnails in the thumbnail view.
     */
    selectedPages: PDFKit.PDFPage[]
    /**
     * Returns the maximum width and height of the thumbnails in the thumbnail view.
     */
    thumbnailSize: CoreFoundation.CGSize
    layoutMode: PDFKit.PDFThumbnailLayoutMode
    contentInset: UIKit.UIEdgeInsets
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}