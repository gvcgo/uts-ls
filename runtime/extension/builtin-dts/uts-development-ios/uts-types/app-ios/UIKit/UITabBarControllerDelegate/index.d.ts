import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods you implement to customize the behavior of a tab bar.
 */
export interface UITabBarControllerDelegate<UITabBarControllerDelegate> extends NSObjectProtocol{
    /**
     * Called to allow the delegate to return a 
 delegate object for use during an animated tab bar transition.
     * @paramLabel _
     * @paramLabel shouldSelect
     */
    tabBarController<UITabBarControllerDelegate>(param1: UIKit.UITabBarController, shouldSelect: UIKit.UIViewController): Swift.Bool;
    /**
     * Called to allow the delegate to return a 
 delegate object for use during an animated tab bar transition.
     * @paramLabel _
     * @paramLabel didSelect
     */
    tabBarController<UITabBarControllerDelegate>(param1: UIKit.UITabBarController, didSelect: UIKit.UIViewController): void;
    /**
     * Called to allow the delegate to return a 
 delegate object for use during an animated tab bar transition.
     * @paramLabel _
     * @paramLabel willBeginCustomizing
     */
    tabBarController<UITabBarControllerDelegate>(param1: UIKit.UITabBarController, willBeginCustomizing: UIKit.UIViewController[]): void;
    /**
     * Called to allow the delegate to return a 
 delegate object for use during an animated tab bar transition.
     * @paramLabel _
     * @paramLabel willEndCustomizing
     * @paramLabel changed
     */
    tabBarController<UITabBarControllerDelegate>(param1: UIKit.UITabBarController, willEndCustomizing: UIKit.UIViewController[], changed: Swift.Bool): void;
    /**
     * Called to allow the delegate to return a 
 delegate object for use during an animated tab bar transition.
     * @paramLabel _
     * @paramLabel didEndCustomizing
     * @paramLabel changed
     */
    tabBarController<UITabBarControllerDelegate>(param1: UIKit.UITabBarController, didEndCustomizing: UIKit.UIViewController[], changed: Swift.Bool): void;
    /**
     * Called to allow the delegate to provide the complete set of supported interface orientations for the tab bar controller.
     * @paramLabel _
     */
    tabBarControllerSupportedInterfaceOrientations<UITabBarControllerDelegate>(param1: UIKit.UITabBarController): UIKit.UIInterfaceOrientationMask;
    /**
     * Called to allow the delegate to provide the preferred orientation for presentation of the tab bar controller.
     * @paramLabel _
     */
    tabBarControllerPreferredInterfaceOrientationForPresentation<UITabBarControllerDelegate>(param1: UIKit.UITabBarController): UIKit.UIInterfaceOrientation;
    /**
     * Called to allow the delegate to return a 
 delegate object for use during an animated tab bar transition.
     * @paramLabel _
     * @paramLabel interactionControllerFor
     */
    tabBarController<UITabBarControllerDelegate>(param1: UIKit.UITabBarController, interactionControllerFor: UIKit.UIViewControllerAnimatedTransitioning): UIKit.UIViewControllerInteractiveTransitioning;
    /**
     * Called to allow the delegate to return a 
 delegate object for use during an animated tab bar transition.
     * @paramLabel _
     * @paramLabel animationControllerForTransitionFrom
     * @paramLabel to
     */
    tabBarController<UITabBarControllerDelegate>(param1: UIKit.UITabBarController, animationControllerForTransitionFrom: UIKit.UIViewController, to: UIKit.UIViewController): UIKit.UIViewControllerAnimatedTransitioning;
}