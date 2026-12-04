import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view that displays an alert message.
 */
export class UIAlertView extends UIKit.UIView{
    /**
     * Creates an alert view from data in an unarchiver.
     * @paramLabel title
     * @paramLabel message
     * @paramLabel delegate
     * @paramLabel cancelButtonTitle
     */
    constructor(title: Swift.String, message: Swift.String, delegate: any, cancelButtonTitle: Swift.String);
    /**
     * Creates an alert view from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates an alert view from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The receiver’s delegate or 
 if it doesn’t have a delegate.
     */
    delegate: AnyObject
    /**
     * The string that appears in the receiver’s title bar.
     */
    title: Swift.String
    /**
     * Descriptive text that provides more details than the title.
     */
    message: Swift.String
    /**
     * Adds a button to the receiver with the given title.
     * @paramLabel withTitle
     */
    addButton(withTitle: Swift.String): Swift.Int;
    /**
     * Returns the title of the button at the given index.
     * @paramLabel at
     */
    buttonTitle(at: Swift.Int): Swift.String;
    /**
     * The number of buttons on the alert view.
     */
    numberOfButtons: Swift.Int
    /**
     * The index number of the cancel button.
     */
    cancelButtonIndex: Swift.Int
    /**
     * The index of the first other button.
     */
    firstOtherButtonIndex: Swift.Int
    /**
     * A Boolean value that indicates whether the receiver is displayed.
     */
    isVisible: Swift.Bool
    /**
     * Displays the receiver using animation.
     */
    show(): void;
    /**
     * Dismisses the receiver, optionally with animation.
     * @paramLabel withClickedButtonIndex
     * @paramLabel animated
     */
    dismiss(withClickedButtonIndex: Swift.Int, animated: Swift.Bool): void;
    /**
     * The kind of alert displayed to the user.
     */
    alertViewStyle: UIKit.UIAlertViewStyle
    /**
     * Returns the text field at the given index
     * @paramLabel at
     */
    textField(at: Swift.Int): UIKit.UITextField;
    /**
     * Creates an alert view from data in an unarchiver.
     */
    constructor();
    /**
     * Creates an alert view from data in an unarchiver.
     * @paramLabel title
     * @paramLabel message
     * @paramLabel delegate
     * @paramLabel cancelButtonTitle
     * @paramLabel otherButtonTitles
     * @paramLabel _
     */
    constructor(title: Swift.String, message: Swift.String, delegate: UIKit.UIAlertViewDelegate, cancelButtonTitle: Swift.String, otherButtonTitles: Swift.String, param6: Swift.String[]);
}