import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that manages the display of content in a popover.
 */
export class UIPopoverPresentationController extends UIKit.UIPresentationController{
    /**
     * The delegate that handles popover-related messages.
     */
    delegate: UIKit.UIPopoverPresentationControllerDelegate
    /**
     * The arrow directions that you allow for the popover.
     */
    permittedArrowDirections: UIKit.UIPopoverArrowDirection
    /**
     * The view containing the anchor rectangle for the popover.
     */
    sourceView: UIKit.UIView
    /**
     * The area in the source view in which you anchor the popover.
     */
    sourceRect: CoreFoundation.CGRect
    /**
     * A Boolean value indicating whether the popover can overlap its view rectangle.
     */
    canOverlapSourceViewRect: Swift.Bool
    /**
     * The item on which to anchor the popover.
     */
    sourceItem: UIKit.UIPopoverPresentationControllerSourceItem
    /**
     * The bar button item on which to anchor the popover.
     */
    barButtonItem: UIKit.UIBarButtonItem
    /**
     * The arrow direction in use by the popover.
     */
    arrowDirection: UIKit.UIPopoverArrowDirection
    /**
     * An array of views that the user can interact with while the popover is visible.
     */
    passthroughViews: UIKit.UIView[]
    /**
     * The color of the popover’s backdrop view.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The margins that define the portion of the screen in which it is permissible to display the popover.
     */
    popoverLayoutMargins: UIKit.UIEdgeInsets
    /**
     * The class to use for displaying the popover background content.
     */
    popoverBackgroundViewClass: UIKit.UIPopoverBackgroundViewMethods.Type
    /**
     * The sheet presentation controller the popover adapts to in compact size classes.
     */
    adaptiveSheetPresentationController: UIKit.UISheetPresentationController
    /**
     * @paramLabel presentedViewController
     * @paramLabel presenting
     */
    constructor(presentedViewController: UIKit.UIViewController, presenting: UIKit.UIViewController);
}