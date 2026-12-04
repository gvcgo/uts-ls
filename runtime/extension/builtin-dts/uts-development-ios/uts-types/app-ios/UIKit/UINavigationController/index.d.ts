export * from "./Operation"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A container view controller that defines a stack-based scheme for navigating hierarchical content.
 */
export class UINavigationController extends UIKit.UIViewController{
    /**
     * Creates a navigation controller from data in an unarchiver.
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * Creates a navigation controller from data in an unarchiver.
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
    /**
     * Creates a navigation controller from data in an unarchiver.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a navigation controller from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Pushes a view controller onto the receiver’s stack and updates the display.
     * @paramLabel _
     * @paramLabel animated
     */
    pushViewController(param1: UIKit.UIViewController, animated: Swift.Bool): void;
    /**
     * Pops the top view controller from the navigation stack and updates the display.
     * @paramLabel animated
     */
    popViewController(animated: Swift.Bool): UIKit.UIViewController;
    /**
     * Pops view controllers until the specified view controller is at the top of the navigation stack.
     * @paramLabel _
     * @paramLabel animated
     */
    popToViewController(param1: UIKit.UIViewController, animated: Swift.Bool): UIKit.UIViewController[];
    /**
     * Pops all the view controllers on the stack except the root view controller and updates the display.
     * @paramLabel animated
     */
    popToRootViewController(animated: Swift.Bool): UIKit.UIViewController[];
    /**
     * The view controller at the top of the navigation stack.
     */
    topViewController: UIKit.UIViewController
    /**
     * The view controller associated with the currently visible view in the navigation interface.
     */
    visibleViewController: UIKit.UIViewController
    /**
     * The view controllers currently on the navigation stack.
     */
    viewControllers: UIKit.UIViewController[]
    /**
     * Replaces the view controllers currently managed by the navigation controller with the specified items.
     * @paramLabel _
     * @paramLabel animated
     */
    setViewControllers(param1: UIKit.UIViewController[], animated: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether the navigation bar is hidden.
     */
    isNavigationBarHidden: Swift.Bool
    /**
     * Sets whether the navigation bar is hidden.
     * @paramLabel _
     * @paramLabel animated
     */
    setNavigationBarHidden(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * The navigation bar managed by the navigation controller.
     */
    navigationBar: UIKit.UINavigationBar
    /**
     * A Boolean indicating whether the navigation controller’s built-in toolbar is visible.
     */
    isToolbarHidden: Swift.Bool
    /**
     * Changes the visibility of the navigation controller’s built-in toolbar.
     * @paramLabel _
     * @paramLabel animated
     */
    setToolbarHidden(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * The custom toolbar associated with the navigation controller.
     */
    toolbar: UIKit.UIToolbar
    /**
     * The delegate of the navigation controller object.
     */
    delegate: UIKit.UINavigationControllerDelegate
    /**
     * The gesture recognizer responsible for popping the top view controller off the navigation stack.
     */
    interactivePopGestureRecognizer: UIKit.UIGestureRecognizer
    /**
     * Presents the specified view controller in the navigation interface.
     * @paramLabel _
     * @paramLabel sender
     */
    show(param1: UIKit.UIViewController, sender: any): void;
    /**
     * A Boolean value indicating whether the navigation controller hides its bars when the keyboard appears.
     */
    hidesBarsWhenKeyboardAppears: Swift.Bool
    /**
     * A Boolean value indicating whether the navigation bar hides its bars in response to a swipe gesture.
     */
    hidesBarsOnSwipe: Swift.Bool
    /**
     * The gesture recognizer used to hide the navigation bar and toolbar. 
     */
    barHideOnSwipeGestureRecognizer: UIKit.UIPanGestureRecognizer
    /**
     * A Boolean value indicating whether the navigation controller hides its bars in a vertically compact environment.
     */
    hidesBarsWhenVerticallyCompact: Swift.Bool
    /**
     * A Boolean value indicating whether the navigation controller allows hiding of its bars using a tap gesture.
     */
    hidesBarsOnTap: Swift.Bool
    /**
     * The gesture recognizer used to hide and show the navigation and toolbar.
     */
    barHideOnTapGestureRecognizer: UIKit.UITapGestureRecognizer
    /**
     * Creates a navigation controller from data in an unarchiver.
     */
    constructor();
    /**
     * A variable that specifies the duration when animating the navigation bar.
     */
    static hideShowBarDuration: CoreGraphics.CGFloat
}