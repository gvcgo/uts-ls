import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface for the delegate of an action sheet object.
 */
export interface UIActionSheetDelegate<UIActionSheetDelegate> extends NSObjectProtocol{
    /**
     * Sent to the delegate after an action sheet is dismissed from the screen.
     * @paramLabel _
     * @paramLabel clickedButtonAt
     */
    actionSheet<UIActionSheetDelegate>(param1: UIKit.UIActionSheet, clickedButtonAt: Swift.Int): void;
    /**
     * Sent to the delegate before an action sheet is canceled.
     * @paramLabel _
     */
    actionSheetCancel<UIActionSheetDelegate>(param1: UIKit.UIActionSheet): void;
    /**
     * Sent to the delegate before an action sheet is presented to the user.
     * @paramLabel _
     */
    willPresent<UIActionSheetDelegate>(param1: UIKit.UIActionSheet): void;
    /**
     * Sent to the delegate after an action sheet is presented to the user. 
     * @paramLabel _
     */
    didPresent<UIActionSheetDelegate>(param1: UIKit.UIActionSheet): void;
    /**
     * Sent to the delegate after an action sheet is dismissed from the screen.
     * @paramLabel _
     * @paramLabel willDismissWithButtonIndex
     */
    actionSheet<UIActionSheetDelegate>(param1: UIKit.UIActionSheet, willDismissWithButtonIndex: Swift.Int): void;
    /**
     * Sent to the delegate after an action sheet is dismissed from the screen.
     * @paramLabel _
     * @paramLabel didDismissWithButtonIndex
     */
    actionSheet<UIActionSheetDelegate>(param1: UIKit.UIActionSheet, didDismissWithButtonIndex: Swift.Int): void;
}