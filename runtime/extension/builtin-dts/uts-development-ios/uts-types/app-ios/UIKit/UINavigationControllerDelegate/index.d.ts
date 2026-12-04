import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for an object that serves as a navigation controller’s delegate.
 */
export interface UINavigationControllerDelegate<UINavigationControllerDelegate> extends NSObjectProtocol{
    /**
     * Allows the delegate to return an interactive animator object for use during view controller transitions.
     * @paramLabel _
     * @paramLabel willShow
     * @paramLabel animated
     */
    navigationController<UINavigationControllerDelegate>(param1: UIKit.UINavigationController, willShow: UIKit.UIViewController, animated: Swift.Bool): void;
    /**
     * Allows the delegate to return an interactive animator object for use during view controller transitions.
     * @paramLabel _
     * @paramLabel didShow
     * @paramLabel animated
     */
    navigationController<UINavigationControllerDelegate>(param1: UIKit.UINavigationController, didShow: UIKit.UIViewController, animated: Swift.Bool): void;
    /**
     * Returns the complete set of supported interface orientations for the navigation controller, as determined by the delegate.
     * @paramLabel _
     */
    navigationControllerSupportedInterfaceOrientations<UINavigationControllerDelegate>(param1: UIKit.UINavigationController): UIKit.UIInterfaceOrientationMask;
    /**
     * Returns the preferred orientation for presentation of the navigation controller, as determined by the delegate.
     * @paramLabel _
     */
    navigationControllerPreferredInterfaceOrientationForPresentation<UINavigationControllerDelegate>(param1: UIKit.UINavigationController): UIKit.UIInterfaceOrientation;
    /**
     * Allows the delegate to return an interactive animator object for use during view controller transitions.
     * @paramLabel _
     * @paramLabel interactionControllerFor
     */
    navigationController<UINavigationControllerDelegate>(param1: UIKit.UINavigationController, interactionControllerFor: UIKit.UIViewControllerAnimatedTransitioning): UIKit.UIViewControllerInteractiveTransitioning;
    /**
     * Allows the delegate to return an interactive animator object for use during view controller transitions.
     * @paramLabel _
     * @paramLabel animationControllerFor
     * @paramLabel from
     * @paramLabel to
     */
    navigationController<UINavigationControllerDelegate>(param1: UIKit.UINavigationController, animationControllerFor: UIKit.UINavigationController.Operation, from: UIKit.UIViewController, to: UIKit.UIViewController): UIKit.UIViewControllerAnimatedTransitioning;
}