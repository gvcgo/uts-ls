import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SafariServices from 'SafariServices';
import * as UIKit from 'UIKit';

/**
 * A protocol used to implement custom event handling for a Safari view controller.
 */
export interface SFSafariViewControllerDelegate<SFSafariViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user tapped an Action button.
     * @paramLabel _
     * @paramLabel activityItemsFor
     * @paramLabel title
     */
    safariViewController<SFSafariViewControllerDelegate>(param1: SafariServices.SFSafariViewController, activityItemsFor: Foundation.URL, title: Swift.String): UIKit.UIActivity[];
    /**
     * Tells the delegate that the user tapped an Action button.
     * @paramLabel _
     * @paramLabel excludedActivityTypesFor
     * @paramLabel title
     */
    safariViewController<SFSafariViewControllerDelegate>(param1: SafariServices.SFSafariViewController, excludedActivityTypesFor: Foundation.URL, title: Swift.String): UIKit.UIActivity.ActivityType[];
    /**
     * Tells the delegate that the user dismissed the view.
     * @paramLabel _
     */
    safariViewControllerDidFinish<SFSafariViewControllerDelegate>(param1: SafariServices.SFSafariViewController): void;
    /**
     * Tells the delegate that the user tapped an Action button.
     * @paramLabel _
     * @paramLabel didCompleteInitialLoad
     */
    safariViewController<SFSafariViewControllerDelegate>(param1: SafariServices.SFSafariViewController, didCompleteInitialLoad: Swift.Bool): void;
    /**
     * Tells the delegate that the user tapped an Action button.
     * @paramLabel _
     * @paramLabel initialLoadDidRedirectTo
     */
    safariViewController<SFSafariViewControllerDelegate>(param1: SafariServices.SFSafariViewController, initialLoadDidRedirectTo: Foundation.URL): void;
    /**
     * @paramLabel _
     */
    safariViewControllerWillOpenInBrowser<SFSafariViewControllerDelegate>(param1: SafariServices.SFSafariViewController): void;
}