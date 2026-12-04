import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A set of methods used by the delegate to respond, with a preview view controller and a commit view controller, to the user pressing a view object on the screen of a device that supports 3D Touch.
 */
export interface UIViewControllerPreviewingDelegate<UIViewControllerPreviewingDelegate> extends NSObjectProtocol{
    /**
     * Called to let you prepare the presentation of a commit (pop) view from your commit view controller.
     * @paramLabel _
     * @paramLabel viewControllerForLocation
     */
    previewingContext<UIViewControllerPreviewingDelegate>(param1: UIKit.UIViewControllerPreviewing, viewControllerForLocation: CoreFoundation.CGPoint): UIKit.UIViewController;
    /**
     * Called to let you prepare the presentation of a commit (pop) view from your commit view controller.
     * @paramLabel _
     * @paramLabel commit
     */
    previewingContext<UIViewControllerPreviewingDelegate>(param1: UIKit.UIViewControllerPreviewing, commit: UIKit.UIViewController): void;
}