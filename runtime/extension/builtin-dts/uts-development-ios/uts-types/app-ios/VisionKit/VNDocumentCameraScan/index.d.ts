import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A single document scanned in the document camera.
 */
export class VNDocumentCameraScan extends ObjectiveC.NSObject{
    /**
     * The number of pages in the scanned document.
     */
    pageCount: Swift.Int
    /**
     * Requests the image of a page at a specified index.
     * @paramLabel at
     */
    imageOfPage(at: Swift.Int): UIKit.UIImage;
    /**
     * The title of the scanned document.
     */
    title: Swift.String
}