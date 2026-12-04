import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A control element that represents a button touch or press.
 */
export class GCControllerButtonInput extends GameController.GCControllerElement{
    /**
     * The block that the element calls when the user changes the level of pressure on the button.
     */
    valueChangedHandler: (param0: [GameController.GCControllerButtonInput, Swift.Float, Swift.Bool])=> void
    /**
     * The block that the element calls when the user presses or releases the button.
     */
    pressedChangedHandler: (param0: [GameController.GCControllerButtonInput, Swift.Float, Swift.Bool])=> void
    /**
     * The block that the element calls when the user touches the button.
     */
    touchedChangedHandler: (param0: [GameController.GCControllerButtonInput, Swift.Float, Swift.Bool, Swift.Bool])=> void
    /**
     * The level of pressure the user is applying to the button.
     */
    value: Swift.Float
    /**
     * A Boolean value that indicates whether the user is pressing the button.
     */
    isPressed: Swift.Bool
    /**
     * A Boolean value that indicates whether the user is touching the button.
     */
    isTouched: Swift.Bool
    /**
     * Sets the pressure value of a snapshot of a button.
     * @paramLabel _
     */
    setValue(param1: Swift.Float): void;
    constructor();
}