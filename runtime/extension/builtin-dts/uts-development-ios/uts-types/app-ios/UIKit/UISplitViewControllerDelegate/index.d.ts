import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The methods adopted by the object you use to manage changes to a split view interface.
 */
export interface UISplitViewControllerDelegate<UISplitViewControllerDelegate>{
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel willChangeTo
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, willChangeTo: UIKit.UISplitViewController.DisplayMode): void;
    /**
     * Asks the delegate to provide the display mode to apply when a split view controller action occurs.
     * @paramLabel in
     */
    targetDisplayModeForAction<UISplitViewControllerDelegate>(_in: UIKit.UISplitViewController): UIKit.UISplitViewController.DisplayMode;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel show
     * @paramLabel sender
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, show: UIKit.UIViewController, sender: any): Swift.Bool;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel showDetail
     * @paramLabel sender
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, showDetail: UIKit.UIViewController, sender: any): Swift.Bool;
    /**
     * Asks the delegate to provide the view controller to display in the primary position when the split view interface expands.
     * @paramLabel forCollapsing
     */
    primaryViewController<UISplitViewControllerDelegate>(forCollapsing: UIKit.UISplitViewController): UIKit.UIViewController;
    /**
     * Asks the delegate to provide the view controller to display in the primary position when the split view interface expands.
     * @paramLabel forExpanding
     */
    primaryViewController<UISplitViewControllerDelegate>(forExpanding: UIKit.UISplitViewController): UIKit.UIViewController;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel collapseSecondary
     * @paramLabel onto
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, collapseSecondary: UIKit.UIViewController, onto: UIKit.UIViewController): Swift.Bool;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel separateSecondaryFrom
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, separateSecondaryFrom: UIKit.UIViewController): UIKit.UIViewController;
    /**
     * Asks the delegate to specify the interface orientations that the split view controller supports.
     * @paramLabel _
     */
    splitViewControllerSupportedInterfaceOrientations<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController): UIKit.UIInterfaceOrientationMask;
    /**
     * Asks the delegate for the orientation to use when presenting the split view controller.
     * @paramLabel _
     */
    splitViewControllerPreferredInterfaceOrientationForPresentation<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController): UIKit.UIInterfaceOrientation;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel willHide
     * @paramLabel with
     * @paramLabel for
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, willHide: UIKit.UIViewController, _with: UIKit.UIBarButtonItem, _for: UIKit.UIPopoverController): void;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel willShow
     * @paramLabel invalidating
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, willShow: UIKit.UIViewController, invalidating: UIKit.UIBarButtonItem): void;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel popoverController
     * @paramLabel willPresent
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, popoverController: UIKit.UIPopoverController, willPresent: UIKit.UIViewController): void;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel shouldHide
     * @paramLabel in
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, shouldHide: UIKit.UIViewController, _in: UIKit.UIInterfaceOrientation): Swift.Bool;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel topColumnForCollapsingToProposedTopColumn
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, topColumnForCollapsingToProposedTopColumn: UIKit.UISplitViewController.Column): UIKit.UISplitViewController.Column;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel displayModeForExpandingToProposedDisplayMode
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, displayModeForExpandingToProposedDisplayMode: UIKit.UISplitViewController.DisplayMode): UIKit.UISplitViewController.DisplayMode;
    /**
     * Tells the delegate that the split view controller interface has collapsed.
     * @paramLabel _
     */
    splitViewControllerDidCollapse<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController): void;
    /**
     * Tells the delegate that the split view controller interface has expanded.
     * @paramLabel _
     */
    splitViewControllerDidExpand<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController): void;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel willShow
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, willShow: UIKit.UISplitViewController.Column): void;
    /**
     * Tells the delegate that the hidden view controller is about to be displayed in a popover.
     * @paramLabel _
     * @paramLabel willHide
     */
    splitViewController<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController, willHide: UIKit.UISplitViewController.Column): void;
    /**
     * Tells the delegate that the interactive presentation gesture is about to begin.
     * @paramLabel _
     */
    splitViewControllerInteractivePresentationGestureWillBegin<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController): void;
    /**
     * Tells the delegate when the interactive presentation gesture ends.
     * @paramLabel _
     */
    splitViewControllerInteractivePresentationGestureDidEnd<UISplitViewControllerDelegate>(param1: UIKit.UISplitViewController): void;
}