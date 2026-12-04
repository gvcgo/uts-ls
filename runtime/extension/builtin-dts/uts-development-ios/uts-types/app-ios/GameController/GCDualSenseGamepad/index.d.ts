import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';

/**
 * A controller profile that supported the DualSense controller.
 */
export class GCDualSenseGamepad extends GameController.GCExtendedGamepad{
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
    /**
     * The controller’s left adaptive trigger element.
     */
    leftTrigger: GameController.GCDualSenseAdaptiveTrigger
    /**
     * The controller’s right adaptive trigger element.
     */
    rightTrigger: GameController.GCDualSenseAdaptiveTrigger
    constructor();
}