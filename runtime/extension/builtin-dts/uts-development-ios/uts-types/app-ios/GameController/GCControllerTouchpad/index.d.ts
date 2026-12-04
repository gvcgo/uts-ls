export * from "./TouchState"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A control element that represents a touch event on a touchpad.
 */
export class GCControllerTouchpad extends GameController.GCControllerElement{
    /**
     * The element that represents the button component on the touchpad.
     */
    button: GameController.GCControllerButtonInput
    /**
     * The block that the element calls when the user begins touching the touchpad.
     */
    touchDown: (param0: [GameController.GCControllerTouchpad, Swift.Float, Swift.Float, Swift.Float, Swift.Bool])=> void
    /**
     * The block that the element calls when the user continues touching the touchpad, not when the user begins or ends touching the touchpad.
     */
    touchMoved: (param0: [GameController.GCControllerTouchpad, Swift.Float, Swift.Float, Swift.Float, Swift.Bool])=> void
    /**
     * The block that the element calls when the user finishes touching the touchpad.
     */
    touchUp: (param0: [GameController.GCControllerTouchpad, Swift.Float, Swift.Float, Swift.Float, Swift.Bool])=> void
    /**
     * The element that represents the state of the user’s touch on the surface of the touchpad.
     */
    touchSurface: GameController.GCControllerDirectionPad
    /**
     * The state of the user’s touch on the surface of the touchpad.
     */
    touchState: GameController.GCControllerTouchpad.TouchState
    /**
     * A Boolean value that determines whether the touch values are absolute or relative.
     */
    reportsAbsoluteTouchSurfaceValues: Swift.Bool
    /**
     * Sets the input values of a snapshot of a touchpad.
     * @paramLabel _
     * @paramLabel yAxis
     * @paramLabel touchDown
     * @paramLabel buttonValue
     */
    setValueForXAxis(param1: Swift.Float, yAxis: Swift.Float, touchDown: Swift.Bool, buttonValue: Swift.Float): void;
    constructor();
}