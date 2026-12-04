import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A control element associated with a directional pad or a thumbstick.
 */
export class GCControllerDirectionPad extends GameController.GCControllerElement{
    /**
     * The block that the directional pad calls when the user changes its values.
     */
    valueChangedHandler: (param0: [GameController.GCControllerDirectionPad, Swift.Float, Swift.Float])=> void
    /**
     * The x-axis element of the directional pad.
     */
    xAxis: GameController.GCControllerAxisInput
    /**
     * The y-axis element of the directional pad.
     */
    yAxis: GameController.GCControllerAxisInput
    /**
     * The button element that changes the positive y-axis.
     */
    up: GameController.GCControllerButtonInput
    /**
     * The button element used for the negative y-axis direction.
     */
    down: GameController.GCControllerButtonInput
    /**
     * The button element that changes the negative x-axis.
     */
    left: GameController.GCControllerButtonInput
    /**
     * The button element that changes the positive x-axis.
     */
    right: GameController.GCControllerButtonInput
    /**
     * Sets the input values of a snapshot of a directional pad.
     * @paramLabel _
     * @paramLabel yAxis
     */
    setValueForXAxis(param1: Swift.Float, yAxis: Swift.Float): void;
    constructor();
}