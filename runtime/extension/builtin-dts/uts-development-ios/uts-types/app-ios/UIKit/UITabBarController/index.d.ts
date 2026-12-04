import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A container view controller that manages a multiselection interface, where the selection determines which child view controller to display. 
 */
export class UITabBarController extends UIKit.UIViewController{
    /**
     * An array of the root view controllers displayed by the tab bar interface.
     */
    viewControllers: UIKit.UIViewController[]
    /**
     * Sets the root view controllers of the tab bar controller. 
     * @paramLabel _
     * @paramLabel animated
     */
    setViewControllers(param1: UIKit.UIViewController[], animated: Swift.Bool): void;
    /**
     * The view controller associated with the currently selected tab item. 
     */
    selectedViewController: UIKit.UIViewController
    /**
     * The index of the view controller associated with the currently selected tab item.
     */
    selectedIndex: Swift.Int
    /**
     * The view controller that manages the More navigation interface.
     */
    moreNavigationController: UIKit.UINavigationController
    /**
     * The subset of view controllers managed by this tab bar controller that can be customized.
     */
    customizableViewControllers: UIKit.UIViewController[]
    /**
     * The tab bar view associated with this controller.
     */
    tabBar: UIKit.UITabBar
    /**
     * The tab bar controller’s delegate object.
     */
    delegate: UIKit.UITabBarControllerDelegate
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}