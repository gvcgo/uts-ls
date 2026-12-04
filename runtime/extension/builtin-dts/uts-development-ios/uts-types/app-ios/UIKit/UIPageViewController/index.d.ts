export * from "./OptionsKey"
export * from "./TransitionStyle"
export * from "./NavigationDirection"
export * from "./SpineLocation"
export * from "./NavigationOrientation"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A container view controller that manages navigation between pages of content, where a child view controller manages each page.
 */
export class UIPageViewController extends UIKit.UIViewController{
    /**
     * Creates a page view controller from data in an unarchiver.
     * @paramLabel transitionStyle
     * @paramLabel navigationOrientation
     * @paramLabel options
     */
    constructor(transitionStyle: UIKit.UIPageViewController.TransitionStyle, navigationOrientation: UIKit.UIPageViewController.NavigationOrientation, options: );
    /**
     * Creates a page view controller from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The delegate object.
     */
    delegate: UIKit.UIPageViewControllerDelegate
    /**
     * The object that provides view controllers.
     */
    dataSource: UIKit.UIPageViewControllerDataSource
    /**
     * The style used to transition between view controllers.
     */
    transitionStyle: UIKit.UIPageViewController.TransitionStyle
    /**
     * The direction along which navigation occurs.
     */
    navigationOrientation: UIKit.UIPageViewController.NavigationOrientation
    /**
     * The location of the spine.
     */
    spineLocation: UIKit.UIPageViewController.SpineLocation
    /**
     * A Boolean value that indicates whether content appears on the back of pages.
     */
    isDoubleSided: Swift.Bool
    /**
     * An array of 
 objects that are configured to handle user interaction.
     */
    gestureRecognizers: UIKit.UIGestureRecognizer[]
    /**
     * The view controllers displayed by the page view controller.
     */
    viewControllers: UIKit.UIViewController[]
    /**
     * Sets the view controllers to be displayed.
     * @paramLabel _
     * @paramLabel direction
     * @paramLabel animated
     * @paramLabel completion
     */
    setViewControllers(param1: UIKit.UIViewController[], direction: UIKit.UIPageViewController.NavigationDirection, animated: Swift.Bool, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Creates a page view controller from data in an unarchiver.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a page view controller from data in an unarchiver.
     */
    constructor();
}