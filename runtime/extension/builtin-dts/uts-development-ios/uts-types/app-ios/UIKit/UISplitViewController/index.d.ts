export * from "./DisplayModeButtonVisibility"
export * from "./SplitBehavior"
export * from "./Column"
export * from "./Style"
export * from "./BackgroundStyle"
export * from "./PrimaryEdge"
export * from "./DisplayMode"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A container view controller that implements a hierarchical interface.
 */
export class UISplitViewController extends UIKit.UIViewController{
    /**
     * Creates a split view controller from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a split view controller from data in an unarchiver.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a split view controller from data in an unarchiver.
     * @paramLabel style
     */
    constructor(style: UIKit.UISplitViewController.Style);
    /**
     * The style that determines the number of columns that the split view interface displays.
     */
    style: UIKit.UISplitViewController.Style
    /**
     * The delegate you use to manage changes to a split view interface.
     */
    delegate: UIKit.UISplitViewControllerDelegate
    /**
     * Specifies whether the secondary view controller shows a button to toggle to and from the secondary-only display mode.
     */
    showsSecondaryOnlyButton: Swift.Bool
    /**
     * The preferred behavior that determines how the child view controllers appear in relation to each other.
     */
    preferredSplitBehavior: UIKit.UISplitViewController.SplitBehavior
    /**
     * The current behavior that determines how the child view controllers appear in relation to each other.
     */
    splitBehavior: UIKit.UISplitViewController.SplitBehavior
    /**
     * Presents the provided view controller in the specified column of the split view interface.
     * @paramLabel _
     * @paramLabel for
     */
    setViewController(param1: UIKit.UIViewController, _for: UIKit.UISplitViewController.Column): void;
    /**
     * Returns the view controller associated with the specified column of the split view interface.
     * @paramLabel for
     */
    viewController(_for: UIKit.UISplitViewController.Column): UIKit.UIViewController;
    /**
     * Dismisses the view controller in the specified column of the split view interface.
     * @paramLabel _
     */
    hide(param1: UIKit.UISplitViewController.Column): void;
    /**
     * Presents the specified view controller as the primary view controller in the split view interface.
     * @paramLabel _
     */
    show(param1: UIKit.UISplitViewController.Column): void;
    /**
     * The array of view controllers the split view controller manages.
     */
    viewControllers: UIKit.UIViewController[]
    /**
     * Specifies whether a hidden view controller can be presented and dismissed using a swipe gesture.
     */
    presentsWithGesture: Swift.Bool
    /**
     * A Boolean value that indicates whether only one of the child view controllers displays. 
     */
    isCollapsed: Swift.Bool
    /**
     * The preferred arrangement of the split view interface.
     */
    preferredDisplayMode: UIKit.UISplitViewController.DisplayMode
    /**
     * The current arrangement of the split view interface.
     */
    displayMode: UIKit.UISplitViewController.DisplayMode
    /**
     * A button that changes the display mode of the split view controller.
     */
    displayModeButtonItem: UIKit.UIBarButtonItem
    /**
     * A setting that determines whether the display mode button is visible in the interface.
     */
    displayModeButtonVisibility: UIKit.UISplitViewController.DisplayModeButtonVisibility
    /**
     * The relative width of the primary view controller’s content.
     */
    preferredPrimaryColumnWidthFraction: CoreGraphics.CGFloat
    /**
     * The preferred width, in points, of the primary view controller’s content.
     */
    preferredPrimaryColumnWidth: CoreGraphics.CGFloat
    /**
     * The minimum width, in points, for the primary view controller’s content.
     */
    minimumPrimaryColumnWidth: CoreGraphics.CGFloat
    /**
     * The maximum width, in points, for the primary view controller’s content.
     */
    maximumPrimaryColumnWidth: CoreGraphics.CGFloat
    /**
     * The width, in points, of the primary view controller’s content.
     */
    primaryColumnWidth: CoreGraphics.CGFloat
    /**
     * The relative width of the supplementary view controller’s content.
     */
    preferredSupplementaryColumnWidthFraction: CoreGraphics.CGFloat
    /**
     * The preferred width, in points, of the supplementary view controller’s content.
     */
    preferredSupplementaryColumnWidth: CoreGraphics.CGFloat
    /**
     * The minimum width, in points, for the supplementary view controller’s content.
     */
    minimumSupplementaryColumnWidth: CoreGraphics.CGFloat
    /**
     * The maximum width, in points, for the supplementary view controller’s content.
     */
    maximumSupplementaryColumnWidth: CoreGraphics.CGFloat
    /**
     * The width, in points, of the supplementary view controller’s content.
     */
    supplementaryColumnWidth: CoreGraphics.CGFloat
    /**
     * The side on which the primary view controller sits.
     */
    primaryEdge: UIKit.UISplitViewController.PrimaryEdge
    /**
     * Presents the specified view controller as the primary view controller in the split view interface.
     * @paramLabel _
     * @paramLabel sender
     */
    show(param1: UIKit.UIViewController, sender: any): void;
    /**
     * Presents the specified view controller as the secondary view controller of the split view interface.
     * @paramLabel _
     * @paramLabel sender
     */
    showDetailViewController(param1: UIKit.UIViewController, sender: any): void;
    /**
     * The background style of the primary view controller.
     */
    primaryBackgroundStyle: UIKit.UISplitViewController.BackgroundStyle
    /**
     * Creates a split view controller from data in an unarchiver.
     */
    constructor();
    /**
     * The default value to apply to a dimension. 
     */
    static automaticDimension: CoreGraphics.CGFloat
}