export * from "./PressType"
export * from "./Phase"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object that represents the presence or movement of a button press on the screen for a particular event.
 */
export class UIPress extends ObjectiveC.NSObject{
    /**
     * The time when the press occurred or when it was last mutated.
     */
    timestamp: Swift.Double
    /**
     * The current press phase of the object.
     */
    phase: UIKit.UIPress.Phase
    /**
     * The type of the specified press.
     */
    type: UIKit.UIPress.PressType
    /**
     * The window in which the press initially occurred.
     */
    window: UIKit.UIWindow
    /**
     * A responder object.
     */
    responder: UIKit.UIResponder
    /**
     * The gesture recognizers that are receiving the press.
     */
    gestureRecognizers: UIKit.UIGestureRecognizer[]
    /**
     * The force of the button press.
     */
    force: CoreGraphics.CGFloat
    /**
     * The key pressed or released on a physical keyboard.
     */
    key: UIKit.UIKey
    constructor();
}