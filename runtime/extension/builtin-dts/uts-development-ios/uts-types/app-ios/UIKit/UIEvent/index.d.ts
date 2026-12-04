export * from "./ButtonMask"
export * from "./EventSubtype"
export * from "./EventType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that describes a single user interaction with your app.
 */
export class UIEvent extends ObjectiveC.NSObject{
    /**
     * Returns the type of the event.
     */
    type: UIKit.UIEvent.EventType
    /**
     * Returns the subtype of the event.
     */
    subtype: UIKit.UIEvent.EventSubtype
    /**
     * The time when the event occurred.
     */
    timestamp: Swift.Double
    /**
     * The set of modifier keys that are pressed for the current event.
     */
    modifierFlags: UIKit.UIKeyModifierFlags
    /**
     * A bit mask that represents which input-device buttons are pressed for the current event.
     */
    buttonMask: UIKit.UIEvent.ButtonMask
    /**
     * All touches associated with the event.
     */
    allTouches: Swift.Set<UIKit.UITouch>
    /**
     * Returns the touch objects that are being delivered to the specified gesture recognizer.
     * @paramLabel for
     */
    touches(_for: UIKit.UIWindow): Swift.Set<UIKit.UITouch>;
    /**
     * Returns the touch objects that are being delivered to the specified gesture recognizer.
     * @paramLabel for
     */
    touches(_for: UIKit.UIView): Swift.Set<UIKit.UITouch>;
    /**
     * Returns the touch objects that are being delivered to the specified gesture recognizer.
     * @paramLabel for
     */
    touches(_for: UIKit.UIGestureRecognizer): Swift.Set<UIKit.UITouch>;
    /**
     * Returns all of the touches associated with the specified main touch.
     * @paramLabel for
     */
    coalescedTouches(_for: UIKit.UITouch): UIKit.UITouch[];
    /**
     * Returns an array of touches that are predicted to occur for the specified touch.
     * @paramLabel for
     */
    predictedTouches(_for: UIKit.UITouch): UIKit.UITouch[];
    constructor();
}