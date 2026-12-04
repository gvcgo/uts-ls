import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The delegate of a page view controller must adopt the 
 protocol. These methods allow the delegate to receive a notification when the device orientation changes and when the user navigates to a new page. For page-curl style transitions, the delegate can provide a different spine location in response to a change in the interface orientation.
 */
export interface UIPageViewControllerDelegate<UIPageViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Returns the spine location for the given orientation.
     * @paramLabel _
     * @paramLabel willTransitionTo
     */
    pageViewController<UIPageViewControllerDelegate>(param1: UIKit.UIPageViewController, willTransitionTo: UIKit.UIViewController[]): void;
    /**
     * Returns the spine location for the given orientation.
     * @paramLabel _
     * @paramLabel didFinishAnimating
     * @paramLabel previousViewControllers
     * @paramLabel transitionCompleted
     */
    pageViewController<UIPageViewControllerDelegate>(param1: UIKit.UIPageViewController, didFinishAnimating: Swift.Bool, previousViewControllers: UIKit.UIViewController[], transitionCompleted: Swift.Bool): void;
    /**
     * Returns the spine location for the given orientation.
     * @paramLabel _
     * @paramLabel spineLocationFor
     */
    pageViewController<UIPageViewControllerDelegate>(param1: UIKit.UIPageViewController, spineLocationFor: UIKit.UIInterfaceOrientation): UIKit.UIPageViewController.SpineLocation;
    /**
     * Returns the complete set of supported interface orientations for the page view controller, as determined by the delegate.
     * @paramLabel _
     */
    pageViewControllerSupportedInterfaceOrientations<UIPageViewControllerDelegate>(param1: UIKit.UIPageViewController): UIKit.UIInterfaceOrientationMask;
    /**
     * Returns the preferred orientation for presentation of the page view controller, as determined by the delegate.
     * @paramLabel _
     */
    pageViewControllerPreferredInterfaceOrientationForPresentation<UIPageViewControllerDelegate>(param1: UIKit.UIPageViewController): UIKit.UIInterfaceOrientation;
}