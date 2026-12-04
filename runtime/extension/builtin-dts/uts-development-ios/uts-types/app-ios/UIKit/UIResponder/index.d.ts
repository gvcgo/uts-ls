import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An abstract interface for responding to and handling events.
 */
export class UIResponder extends ObjectiveC.NSObject{
    /**
     * Returns the next responder in the responder chain, or 
 if there’s no next responder.
     */
    next: UIKit.UIResponder
    /**
     * Returns a Boolean value indicating whether this object can become the first responder.
     */
    canBecomeFirstResponder: Swift.Bool
    /**
     * Asks UIKit to make this object the first responder in its window.
     */
    becomeFirstResponder(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the responder is willing to relinquish first-responder status.
     */
    canResignFirstResponder: Swift.Bool
    /**
     * Notifies this object that it has been asked to relinquish its status as first responder in its window.
     */
    resignFirstResponder(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether this object is the first responder.
     */
    isFirstResponder: Swift.Bool
    /**
     * Tells this object that one or more new touches occurred in a view or window.
     * @paramLabel _
     * @paramLabel with
     */
    touchesBegan(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Tells the responder when one or more touches associated with an event changed.
     * @paramLabel _
     * @paramLabel with
     */
    touchesMoved(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Tells the responder when one or more fingers are raised from a view or window.
     * @paramLabel _
     * @paramLabel with
     */
    touchesEnded(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Tells the responder when a system event (such as a system alert) cancels a touch sequence.
     * @paramLabel _
     * @paramLabel with
     */
    touchesCancelled(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Tells the responder that updated values were received for previously estimated properties or that an update is no longer expected.
     * @paramLabel _
     */
    touchesEstimatedPropertiesUpdated(param1: Swift.Set<UIKit.UITouch>): void;
    /**
     * Tells this object when a physical button is first pressed.
     * @paramLabel _
     * @paramLabel with
     */
    pressesBegan(param1: Swift.Set<UIKit.UIPress>, _with: UIKit.UIPressesEvent): void;
    /**
     * Tells this object when a value associated with a press has changed.
     * @paramLabel _
     * @paramLabel with
     */
    pressesChanged(param1: Swift.Set<UIKit.UIPress>, _with: UIKit.UIPressesEvent): void;
    /**
     * Tells the object when a button is released.
     * @paramLabel _
     * @paramLabel with
     */
    pressesEnded(param1: Swift.Set<UIKit.UIPress>, _with: UIKit.UIPressesEvent): void;
    /**
     * Tells this object when a system event (such as a low-memory warning) cancels a press event.
     * @paramLabel _
     * @paramLabel with
     */
    pressesCancelled(param1: Swift.Set<UIKit.UIPress>, _with: UIKit.UIPressesEvent): void;
    /**
     * Tells the responder that a motion event has begun.
     * @paramLabel _
     * @paramLabel with
     */
    motionBegan(param1: UIKit.UIEvent.EventSubtype, _with: UIKit.UIEvent): void;
    /**
     * Tells the responder that a motion event has ended.
     * @paramLabel _
     * @paramLabel with
     */
    motionEnded(param1: UIKit.UIEvent.EventSubtype, _with: UIKit.UIEvent): void;
    /**
     * Tells the responder that a motion event has been canceled.
     * @paramLabel _
     * @paramLabel with
     */
    motionCancelled(param1: UIKit.UIEvent.EventSubtype, _with: UIKit.UIEvent): void;
    /**
     * Tells the object when a remote-control event is received.
     * @paramLabel with
     */
    remoteControlReceived(_with: UIKit.UIEvent): void;
    /**
     * Requests the receiving responder to enable or disable the specified command in the user interface.
     * @paramLabel _
     * @paramLabel withSender
     */
    canPerformAction(param1: ObjectiveC.Selector, withSender: any): Swift.Bool;
    /**
     * Returns the target object that responds to an action.
     * @paramLabel forAction
     * @paramLabel withSender
     */
    target(forAction: ObjectiveC.Selector, withSender: any): any;
    /**
     * Asks the receiving responder to add and remove items from a menu system.
     * @paramLabel with
     */
    buildMenu(_with: UIKit.UIMenuBuilder): void;
    /**
     * Asks the receiving responder to validate the command.
     * @paramLabel _
     */
    validate(param1: UIKit.UICommand): void;
    /**
     * Returns the nearest shared undo manager in the responder chain.
     */
    undoManager: Foundation.UndoManager
    editingInteractionConfiguration: UIKit.UIEditingInteractionConfiguration
    constructor();
    /**
     * A notification that posts immediately prior to the display of the keyboard.
     */
    static keyboardWillShowNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts immediately after the display of the keyboard.
     */
    static keyboardDidShowNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts immediately prior to the dismissal of the keyboard.
     */
    static keyboardWillHideNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts immediately after the dismissal of the keyboard.
     */
    static keyboardDidHideNotification: Foundation.NSNotification.Name
    /**
     * A user info key to retrieve the keyboard’s frame at the beginning of its animation.
     */
    static keyboardFrameBeginUserInfoKey: Swift.String
    /**
     * A user info key to retrieve the keyboard’s frame at the end of its animation.
     */
    static keyboardFrameEndUserInfoKey: Swift.String
    /**
     * A user info key to retrieve the duration of the keyboard animation in seconds.
     */
    static keyboardAnimationDurationUserInfoKey: Swift.String
    /**
     * A user info key to retrieve the animation curve that the system uses to animate the keyboard onto or off the screen.
     */
    static keyboardAnimationCurveUserInfoKey: Swift.String
    /**
     * A user info key to retrieve a Boolean value that indicates whether the keyboard belongs to the current app.
     */
    static keyboardIsLocalUserInfoKey: Swift.String
    /**
     * A notification that posts immediately prior to a change in the keyboard’s frame.
     */
    static keyboardWillChangeFrameNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts immediately after a change in the keyboard’s frame.
     */
    static keyboardDidChangeFrameNotification: Foundation.NSNotification.Name
    /**
     * The key commands that trigger actions on this responder.
     */
    keyCommands: UIKit.UIKeyCommand[]
    /**
     * The custom input view to display when the responder becomes the first responder.
     */
    inputView: UIKit.UIView
    /**
     * The custom input accessory view to display when the responder becomes the first responder.
     */
    inputAccessoryView: UIKit.UIView
    /**
     * The input assistant to use when configuring the keyboard’s shortcuts bar.
     */
    inputAssistantItem: UIKit.UITextInputAssistantItem
    /**
     * The custom input view controller to use when the responder becomes the first responder.
     */
    inputViewController: UIKit.UIInputViewController
    /**
     * The custom input accessory view controller to display when the responder becomes the first responder.
     */
    inputAccessoryViewController: UIKit.UIInputViewController
    /**
     * The text input mode for this responder object.
     */
    textInputMode: UIKit.UITextInputMode
    /**
     * An identifier signifying that the responder should preserve its text input mode information.
     */
    textInputContextIdentifier: Swift.String
    /**
     * Clears text input mode information from the app’s user defaults.
     * @paramLabel _
     */
    static clearTextInputContextIdentifier(param1: Swift.String): void;
    /**
     * Updates the custom input and accessory views when the object is the first responder.
     */
    reloadInputViews(): void;
    /**
     * An object encapsulating a user activity supported by this responder.
     */
    userActivity: Foundation.NSUserActivity
    /**
     * Updates the state of the given user activity.
     * @paramLabel _
     */
    updateUserActivityState(param1: Foundation.NSUserActivity): void;
    /**
     * Restores the state needed to continue the given user activity.
     * @paramLabel _
     */
    restoreUserActivityState(param1: Foundation.NSUserActivity): void;
    /**
     * @paramLabel _
     */
    captureTextFromCamera(param1: any): void;
    activityItemsConfiguration: UIKit.UIActivityItemsConfigurationReading
}