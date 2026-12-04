import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for a popover presentation delegate, which lets you customize the behavior of a popover-based presentation.
 */
export interface UIPopoverPresentationControllerDelegate<UIPopoverPresentationControllerDelegate> extends UIAdaptivePresentationControllerDelegate, NSObjectProtocol{
    /**
     * Notifies the delegate that the popover is about to be presented. 
     * @paramLabel _
     */
    prepareForPopoverPresentation<UIPopoverPresentationControllerDelegate>(param1: UIKit.UIPopoverPresentationController): void;
    /**
     * Asks the delegate if the popover should be dismissed.
     * @paramLabel _
     */
    popoverPresentationControllerShouldDismissPopover<UIPopoverPresentationControllerDelegate>(param1: UIKit.UIPopoverPresentationController): Swift.Bool;
    /**
     * Tells the delegate that the popover was dismissed.
     * @paramLabel _
     */
    popoverPresentationControllerDidDismissPopover<UIPopoverPresentationControllerDelegate>(param1: UIKit.UIPopoverPresentationController): void;
    /**
     * Tells the delegate that UIKit needs to reposition the popover’s location. 
     * @paramLabel _
     * @paramLabel willRepositionPopoverTo
     * @paramLabel in
     */
    popoverPresentationController<UIPopoverPresentationControllerDelegate>(param1: UIKit.UIPopoverPresentationController, willRepositionPopoverTo: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, _in: Swift.AutoreleasingUnsafeMutablePointer<UIKit.UIView>): void;
}