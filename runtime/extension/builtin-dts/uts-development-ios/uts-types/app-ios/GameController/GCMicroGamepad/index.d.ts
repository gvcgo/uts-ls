import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A controller profile that supports the Siri Remote.
 */
export class GCMicroGamepad extends GameController.GCPhysicalInputProfile{
    /**
     * The controller associated with this profile.
     */
    controller: GameController.GCController
    /**
     * The block that this profile calls when an element’s value changes.
     */
    valueChangedHandler: (param0: [GameController.GCMicroGamepad, GameController.GCControllerElement])=> void
    /**
     * Saves a snapshot of all of the profile’s elements.
     */
    saveSnapshot(): GameController.GCMicroGamepadSnapshot;
    /**
     * The controller’s directional pad element.
     */
    dpad: GameController.GCControllerDirectionPad
    /**
     * The button that the user activates by pressing harder on the touchpad.
     */
    buttonA: GameController.GCControllerButtonInput
    /**
     * The second face button element.
     */
    buttonX: GameController.GCControllerButtonInput
    /**
     * The menu face button that players use to enter the main menu and pause the game.
     */
    buttonMenu: GameController.GCControllerButtonInput
    /**
     * A Boolean value that indicates whether the directional pad reports absolute or relative values.
     */
    reportsAbsoluteDpadValues: Swift.Bool
    /**
     * A Boolean value that indicates whether the profile reports the directional pad values relative to its current orientation.
     */
    allowsRotation: Swift.Bool
    /**
     * Copies the input values from a specified micro gamepad to a snapshot of a micro gamepad.
     * @paramLabel _
     */
    setStateFrom(param1: GameController.GCMicroGamepad): void;
    constructor();
}