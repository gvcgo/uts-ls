import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interaction that enables a gesture to present the large content viewer for cases when supporting the largest dynamic type sizes isn’t appropriate.
 */
export class UILargeContentViewerInteraction extends ObjectiveC.NSObject{
    /**
     * Creates an interaction object with the specified delegate.
     * @paramLabel delegate
     */
    constructor(delegate: UIKit.UILargeContentViewerInteractionDelegate);
    /**
     * An object that can fine-tune the large content viewer interactions, especially in the presence of other gesture recognizers.
     */
    delegate: UIKit.UILargeContentViewerInteractionDelegate
    /**
     * A gesture recognizer that you can use to set up simultaneous recognition or failure relationships with other gesture recognizers.
     */
    gestureRecognizerForExclusionRelationship: UIKit.UIGestureRecognizer
    /**
     * A Boolean value that indicates whether the large content viewer is enabled on the device.
     */
    static isEnabled: Swift.Bool
    /**
     * Creates an interaction object with the specified delegate.
     */
    constructor();
    /**
     * A notification the system posts when it enables or disables the large content viewer.
     */
    static enabledStatusDidChangeNotification: Foundation.NSNotification.Name
}