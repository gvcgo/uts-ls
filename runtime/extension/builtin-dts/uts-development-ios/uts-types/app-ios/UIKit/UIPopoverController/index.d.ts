import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that manages the presentation of content in a popover.
 */
export class UIPopoverController extends ObjectiveC.NSObject{
    /**
     * Returns an initialized popover controller object.
     * @paramLabel contentViewController
     */
    constructor(contentViewController: UIKit.UIViewController);
    /**
     * The delegate you want to receive popover controller messages.
     */
    delegate: UIKit.UIPopoverControllerDelegate
    /**
     * The view controller responsible for the content portion of the popover.
     */
    contentViewController: UIKit.UIViewController
    /**
     * Sets the view controller responsible for the content portion of the popover.
     * @paramLabel _
     * @paramLabel animated
     */
    setContentView(param1: UIKit.UIViewController, animated: Swift.Bool): void;
    /**
     * The size of the popover’s content view.
     */
    contentSize: CoreFoundation.CGSize
    /**
     * Changes the size of the popover’s content view.
     * @paramLabel _
     * @paramLabel animated
     */
    setContentSize(param1: CoreFoundation.CGSize, animated: Swift.Bool): void;
    /**
     * A Boolean value indicating whether the popover is currently visible.
     */
    isPopoverVisible: Swift.Bool
    /**
     * The direction of the popover’s arrow.
     */
    arrowDirection: UIKit.UIPopoverArrowDirection
    /**
     * An array of views that the user can interact with while the popover is visible.
     */
    passthroughViews: UIKit.UIView[]
    /**
     * Displays the popover and anchors it to the specified bar button item.
     * @paramLabel from
     * @paramLabel in
     * @paramLabel permittedArrowDirections
     * @paramLabel animated
     */
    present(from: CoreFoundation.CGRect, _in: UIKit.UIView, permittedArrowDirections: UIKit.UIPopoverArrowDirection, animated: Swift.Bool): void;
    /**
     * Displays the popover and anchors it to the specified bar button item.
     * @paramLabel from
     * @paramLabel permittedArrowDirections
     * @paramLabel animated
     */
    present(from: UIKit.UIBarButtonItem, permittedArrowDirections: UIKit.UIPopoverArrowDirection, animated: Swift.Bool): void;
    /**
     * Dismisses the popover programmatically.
     * @paramLabel animated
     */
    dismiss(animated: Swift.Bool): void;
    /**
     * The color of the popover’s backdrop view.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The margins that define the portion of the screen in which it is permissible to display the popover.
     */
    layoutMargins: UIKit.UIEdgeInsets
    /**
     * The class to use for displaying the popover background content.
     */
    backgroundViewClass: Swift.AnyObject.Type
    /**
     * Returns an initialized popover controller object.
     */
    constructor();
}