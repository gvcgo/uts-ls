import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view that presents a set of alternatives for how to proceed with a task.
 */
export class UIActionSheet extends UIKit.UIView{
    /**
     * Initializes the action sheet using the specified starting parameters.
     * @paramLabel title
     * @paramLabel delegate
     * @paramLabel cancelButtonTitle
     * @paramLabel destructiveButtonTitle
     */
    constructor(title: Swift.String, delegate: UIKit.UIActionSheetDelegate, cancelButtonTitle: Swift.String, destructiveButtonTitle: Swift.String);
    /**
     * The receiver’s delegate or 
 if it doesn’t have a delegate.
     */
    delegate: UIKit.UIActionSheetDelegate
    /**
     * The string that appears in the receiver’s title bar.
     */
    title: Swift.String
    /**
     * The receiver’s presentation style.
     */
    actionSheetStyle: UIKit.UIActionSheetStyle
    /**
     * Adds a custom button to the action sheet.
     * @paramLabel withTitle
     */
    addButton(withTitle: Swift.String): Swift.Int;
    /**
     * Returns the title of the button at the specified index.
     * @paramLabel at
     */
    buttonTitle(at: Swift.Int): Swift.String;
    /**
     * The number of buttons on the action sheet.
     */
    numberOfButtons: Swift.Int
    /**
     * The index number of the cancel button.
     */
    cancelButtonIndex: Swift.Int
    /**
     * The index number of the destructive button.
     */
    destructiveButtonIndex: Swift.Int
    /**
     * The index of the first custom button.
     */
    firstOtherButtonIndex: Swift.Int
    /**
     * A Boolean value that indicates whether the receiver is displayed.
     */
    isVisible: Swift.Bool
    /**
     * Displays an action sheet that originates from the specified view.
     * @paramLabel from
     */
    show(from: UIKit.UIToolbar): void;
    /**
     * Displays an action sheet that originates from the specified view.
     * @paramLabel from
     */
    show(from: UIKit.UITabBar): void;
    /**
     * Displays an action sheet that originates from the specified view.
     * @paramLabel from
     * @paramLabel animated
     */
    show(from: UIKit.UIBarButtonItem, animated: Swift.Bool): void;
    /**
     * Displays an action sheet that originates from the specified view.
     * @paramLabel from
     * @paramLabel in
     * @paramLabel animated
     */
    show(from: CoreFoundation.CGRect, _in: UIKit.UIView, animated: Swift.Bool): void;
    /**
     * Displays an action sheet that originates from the specified view.
     * @paramLabel in
     */
    show(_in: UIKit.UIView): void;
    /**
     * Dismisses the action sheet immediately using an optional animation.
     * @paramLabel withClickedButtonIndex
     * @paramLabel animated
     */
    dismiss(withClickedButtonIndex: Swift.Int, animated: Swift.Bool): void;
    /**
     * Initializes the action sheet using the specified starting parameters.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes the action sheet using the specified starting parameters.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes the action sheet using the specified starting parameters.
     */
    constructor();
    /**
     * Initializes the action sheet using the specified starting parameters.
     * @paramLabel title
     * @paramLabel delegate
     * @paramLabel cancelButtonTitle
     * @paramLabel destructiveButtonTitle
     * @paramLabel otherButtonTitles
     * @paramLabel _
     */
    constructor(title: Swift.String, delegate: UIKit.UIActionSheetDelegate, cancelButtonTitle: Swift.String, destructiveButtonTitle: Swift.String, otherButtonTitles: Swift.String, param6: Swift.String[]);
}