import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A control element that tracks movement along an axis.
 */
export class GCControllerAxisInput extends GameController.GCControllerElement{
    /**
     * The block that the element calls when the user changes the axis value.
     */
    valueChangedHandler: (param0: [GameController.GCControllerAxisInput, Swift.Float])=> void
    /**
     * The current value of the axis.
     */
    value: Swift.Float
    /**
     * Sets the normalized value of the axis.
     * @paramLabel _
     */
    setValue(param1: Swift.Float): void;
    constructor();
}