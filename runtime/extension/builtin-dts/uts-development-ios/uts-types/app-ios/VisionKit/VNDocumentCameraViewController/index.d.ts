import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as VisionKit from 'VisionKit';

/**
 * A view controller that shows what the document camera sees.
 */
export class VNDocumentCameraViewController extends UIKit.UIViewController{
    /**
     * The delegate to be notified when the user saves or cancels the document scanner.
     */
    delegate: VisionKit.VNDocumentCameraViewControllerDelegate
    /**
     * A Boolean variable that indicates whether or not the current device supports document scanning.
     */
    static isSupported: Swift.Bool
    constructor();
}