import * as Swift from 'Swift';
import * as ReplayKit from 'ReplayKit';

/**
 * The protocol you implement to respond to changes to a screen-recording user interface.
 */
export interface RPPreviewViewControllerDelegate<RPPreviewViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Indicates that the preview view controller is ready to be dismissed.
     * @paramLabel _
     */
    previewControllerDidFinish<RPPreviewViewControllerDelegate>(param1: ReplayKit.RPPreviewViewController): void;
    /**
     * Indicates that the preview view controller is ready to be dismissed with associated activity types.
     * @paramLabel _
     * @paramLabel didFinishWithActivityTypes
     */
    previewController<RPPreviewViewControllerDelegate>(param1: ReplayKit.RPPreviewViewController, didFinishWithActivityTypes: Swift.Set<Swift.String>): void;
}