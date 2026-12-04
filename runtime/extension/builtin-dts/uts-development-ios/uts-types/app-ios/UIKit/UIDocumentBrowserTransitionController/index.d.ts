import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * An object that implements the standard loading and transition animations for a document browser.
 */
export class UIDocumentBrowserTransitionController extends ObjectiveC.NSObject{
    /**
     * A progress object that tracks a document as it loads.
     */
    loadingProgress: Foundation.Progress
    /**
     * The target view for transition animations when presenting or dismissing the transition controller's document.
     */
    targetView: UIKit.UIView
}