import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The interface for the delegate of a popover controller object.
 */
export interface UIPopoverControllerDelegate<UIPopoverControllerDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate if the popover should be dismissed.
     * @paramLabel _
     */
    popoverControllerShouldDismissPopover<UIPopoverControllerDelegate>(param1: UIKit.UIPopoverController): Swift.Bool;
    /**
     * Tells the delegate that the popover was dismissed.
     * @paramLabel _
     */
    popoverControllerDidDismissPopover<UIPopoverControllerDelegate>(param1: UIKit.UIPopoverController): void;
    /**
     * Tells the delegate that the popover controller needs to change the popover’s location in its view. 
     * @paramLabel _
     * @paramLabel willRepositionPopoverTo
     * @paramLabel in
     */
    popoverController<UIPopoverControllerDelegate>(param1: UIKit.UIPopoverController, willRepositionPopoverTo: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, _in: Swift.AutoreleasingUnsafeMutablePointer<UIKit.UIView>): void;
}