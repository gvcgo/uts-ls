import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that customizes the behavior of the large content viewer interactions.
 */
export interface UILargeContentViewerInteractionDelegate<UILargeContentViewerInteractionDelegate> extends NSObjectProtocol{
    /**
     * Identifies the large content viewer item for the specified interaction and location.
     * @paramLabel _
     * @paramLabel didEndOn
     * @paramLabel at
     */
    largeContentViewerInteraction<UILargeContentViewerInteractionDelegate>(param1: UIKit.UILargeContentViewerInteraction, didEndOn: UIKit.UILargeContentViewerItem, at: CoreFoundation.CGPoint): void;
    /**
     * Identifies the large content viewer item for the specified interaction and location.
     * @paramLabel _
     * @paramLabel itemAt
     */
    largeContentViewerInteraction<UILargeContentViewerInteractionDelegate>(param1: UIKit.UILargeContentViewerInteraction, itemAt: CoreFoundation.CGPoint): UIKit.UILargeContentViewerItem;
    /**
     * Specifies which view controller should display the large content viewer.
     * @paramLabel for
     */
    viewController<UILargeContentViewerInteractionDelegate>(_for: UIKit.UILargeContentViewerInteraction): UIKit.UIViewController;
}