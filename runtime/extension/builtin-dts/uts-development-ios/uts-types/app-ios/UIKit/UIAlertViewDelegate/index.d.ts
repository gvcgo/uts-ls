import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for the delegate of an alert view object.
 */
export interface UIAlertViewDelegate<UIAlertViewDelegate> extends NSObjectProtocol{
    /**
     * Sent to the delegate after an alert view is dismissed from the screen.
     * @paramLabel _
     * @paramLabel clickedButtonAt
     */
    alertView<UIAlertViewDelegate>(param1: UIKit.UIAlertView, clickedButtonAt: Swift.Int): void;
    /**
     * Sent to the delegate before an alert view is canceled.
     * @paramLabel _
     */
    alertViewCancel<UIAlertViewDelegate>(param1: UIKit.UIAlertView): void;
    /**
     * Sent to the delegate before a model view is presented to the user.
     * @paramLabel _
     */
    willPresent<UIAlertViewDelegate>(param1: UIKit.UIAlertView): void;
    /**
     * Sent to the delegate after an alert view is presented to the user. 
     * @paramLabel _
     */
    didPresent<UIAlertViewDelegate>(param1: UIKit.UIAlertView): void;
    /**
     * Sent to the delegate after an alert view is dismissed from the screen.
     * @paramLabel _
     * @paramLabel willDismissWithButtonIndex
     */
    alertView<UIAlertViewDelegate>(param1: UIKit.UIAlertView, willDismissWithButtonIndex: Swift.Int): void;
    /**
     * Sent to the delegate after an alert view is dismissed from the screen.
     * @paramLabel _
     * @paramLabel didDismissWithButtonIndex
     */
    alertView<UIAlertViewDelegate>(param1: UIKit.UIAlertView, didDismissWithButtonIndex: Swift.Int): void;
    /**
     * Sent to the delegate to determine whether the first non-cancel button in the alert should be enabled.
     * @paramLabel _
     */
    alertViewShouldEnableFirstOtherButton<UIAlertViewDelegate>(param1: UIKit.UIAlertView): Swift.Bool;
}