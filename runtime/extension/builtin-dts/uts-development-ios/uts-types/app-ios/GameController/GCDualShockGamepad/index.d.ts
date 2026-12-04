import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';

/**
 * A controller profile that supports the DualShock 4 controller.
 */
export class GCDualShockGamepad extends GameController.GCExtendedGamepad{
    /**
     * The button element on the touchpad of the controller.
     */
    touchpadButton: GameController.GCControllerButtonInput
    /**
     * The location of the player’s primary finger on the touchpad.
     */
    touchpadPrimary: GameController.GCControllerDirectionPad
    /**
     * The location of the player’s secondary finger on the touchpad.
     */
    touchpadSecondary: GameController.GCControllerDirectionPad
    constructor();
}