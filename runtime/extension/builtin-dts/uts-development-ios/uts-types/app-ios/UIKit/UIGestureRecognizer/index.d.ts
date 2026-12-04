export * from "./State"

import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * The base class for concrete gesture recognizers.
 */
export class UIGestureRecognizer extends ObjectiveC.NSObject{
    /**
     * Creates a gesture recognizer.
     * @paramLabel target
     * @paramLabel action
     */
    constructor(target: any, action: ObjectiveC.Selector);
    /**
     * Creates a gesture recognizer.
     */
    constructor();
    /**
     * Creates a gesture recognizer.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Adds a target and an action to a gesture-recognizer object. 
     * @paramLabel _
     * @paramLabel action
     */
    addTarget(param1: any, action: ObjectiveC.Selector): void;
    /**
     * Removes a target and an action from a gesture-recognizer object.
     * @paramLabel _
     * @paramLabel action
     */
    removeTarget(param1: any, action: ObjectiveC.Selector): void;
    /**
     * The current state of the gesture recognizer.
     */
    state: UIKit.UIGestureRecognizer.State
    /**
     * The delegate of the gesture recognizer.
     */
    delegate: UIKit.UIGestureRecognizerDelegate
    /**
     * A Boolean property that indicates whether the gesture recognizer is enabled.
     */
    isEnabled: Swift.Bool
    /**
     * The view the gesture recognizer is attached to.
     */
    view: UIKit.UIView
    /**
     * A Boolean value that determines whether touches are delivered to a view when a gesture is recognized.
     */
    cancelsTouchesInView: Swift.Bool
    /**
     * A Boolean value that determines whether the gesture recognizer delays sending touches in a begin phase to its view.
     */
    delaysTouchesBegan: Swift.Bool
    /**
     * A Boolean value that determines whether the gesture recognizer delays sending touches in an end phase to its view.
     */
    delaysTouchesEnded: Swift.Bool
    /**
     * An array of touch types used to distinguish type of touches.
     */
    allowedTouchTypes: Foundation.NSNumber[]
    /**
     * An array of press types used to distinguish the type of button press.
     */
    allowedPressTypes: Foundation.NSNumber[]
    /**
     * A Boolean value that indicates whether the gesture recognizer considers touches of different types simultaneously.
     */
    requiresExclusiveTouchType: Swift.Bool
    /**
     * Creates a dependency relationship between the gesture recognizer and another gesture recognizer when the objects are created.
     * @paramLabel toFail
     */
    require(toFail: UIKit.UIGestureRecognizer): void;
    /**
     * Returns the location of one of the gesture’s touches in the local coordinate system of a given view. 
     * @paramLabel in
     */
    location(_in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * The number of touches involved in the gesture represented by the gesture recognizer.
     */
    numberOfTouches: Swift.Int
    /**
     * Returns the location of one of the gesture’s touches in the local coordinate system of a given view. 
     * @paramLabel ofTouch
     * @paramLabel in
     */
    location(ofTouch: Swift.Int, _in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * The name associated with the gesture recognizer.
     */
    name: Swift.String
    /**
     * The bit mask of modifier flags in the gesture represented by the gesture recognizer.
     */
    modifierFlags: UIKit.UIKeyModifierFlags
    /**
     * A bit mask of the buttons in the gesture represented by the gesture recognizer.
     */
    buttonMask: UIKit.UIEvent.ButtonMask
    /**
     * Tells the gesture recognizer to ignore a specific press of the given event. 
     * @paramLabel _
     * @paramLabel for
     */
    ignore(param1: UIKit.UITouch, _for: UIKit.UIEvent): void;
    /**
     * Tells the gesture recognizer to ignore a specific press of the given event. 
     * @paramLabel _
     * @paramLabel for
     */
    ignore(param1: UIKit.UIPress, _for: UIKit.UIPressesEvent): void;
    /**
     * Overridden to reset internal state when a gesture recognition attempt completes.
     */
    reset(): void;
    /**
     * Overridden to indicate that the receiver can prevent the specified gesture recognizer from recognizing its gesture.
     * @paramLabel _
     */
    canPrevent(param1: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * Overridden to indicate that the specified gesture recognizer can prevent the receiver from recognizing a gesture.
     * @paramLabel by
     */
    canBePrevented(by: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * Overridden to indicate that the receiver requires the specified gesture recognizer to fail.
     * @paramLabel of
     */
    shouldRequireFailure(of: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * Overridden to indicate that the receiver should be required to fail by the specified gesture recognizer.
     * @paramLabel by
     */
    shouldBeRequiredToFail(by: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * @paramLabel _
     */
    shouldReceive(param1: UIKit.UIEvent): Swift.Bool;
    /**
     * Sent to the gesture recognizer when one or more fingers touch down in the associated view.
     * @paramLabel _
     * @paramLabel with
     */
    touchesBegan(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Sent to the gesture recognizer when one or more fingers move in the associated view.
     * @paramLabel _
     * @paramLabel with
     */
    touchesMoved(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Sent to the gesture recognizer when one or more fingers lift from the associated view.
     * @paramLabel _
     * @paramLabel with
     */
    touchesEnded(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Sent to the gesture recognizer when a system event (such as an incoming phone call) cancels a touch event.
     * @paramLabel _
     * @paramLabel with
     */
    touchesCancelled(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Sent to the gesture recognizer when the estimated properties for a touch have changed so that they are no longer estimated, or an update is no longer expected.
     * @paramLabel _
     */
    touchesEstimatedPropertiesUpdated(param1: Swift.Set<UIKit.UITouch>): void;
    /**
     * Sent to the receiver when a physical button is pressed in the associated view.
     * @paramLabel _
     * @paramLabel with
     */
    pressesBegan(param1: Swift.Set<UIKit.UIPress>, _with: UIKit.UIPressesEvent): void;
    /**
     * Sent to the receiver when the 
 of the press has changed in the associated view.
     * @paramLabel _
     * @paramLabel with
     */
    pressesChanged(param1: Swift.Set<UIKit.UIPress>, _with: UIKit.UIPressesEvent): void;
    /**
     * Sent to the receiver when a button is released from the associated view.
     * @paramLabel _
     * @paramLabel with
     */
    pressesEnded(param1: Swift.Set<UIKit.UIPress>, _with: UIKit.UIPressesEvent): void;
    /**
     * Sent to the receiver when a system event (such as a low-memory warning) cancels a press event.
     * @paramLabel _
     * @paramLabel with
     */
    pressesCancelled(param1: Swift.Set<UIKit.UIPress>, _with: UIKit.UIPressesEvent): void;
}