import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';

/**
 * A controller profile that supports the extended set of gamepad controls.
 */
export class GCExtendedGamepad extends GameController.GCPhysicalInputProfile{
    /**
     * The controller for the profile.
     */
    controller: GameController.GCController
    /**
     * The block that the profile calls when an element’s value changes.
     */
    valueChangedHandler: (param0: [GameController.GCExtendedGamepad, GameController.GCControllerElement])=> void
    /**
     * Saves a snapshot of all of the profile’s elements.
     */
    saveSnapshot(): GameController.GCExtendedGamepadSnapshot;
    /**
     * The controller’s directional pad element.
     */
    dpad: GameController.GCControllerDirectionPad
    /**
     * The bottom face button that uses 
 or another indicator as its label.
     */
    buttonA: GameController.GCControllerButtonInput
    /**
     * The right face button that uses 
 or another indicator as its label.
     */
    buttonB: GameController.GCControllerButtonInput
    /**
     * The left face button that uses 
 or another indicator as its label.
     */
    buttonX: GameController.GCControllerButtonInput
    /**
     * The top face button that uses 
 or another indicator as its label.
     */
    buttonY: GameController.GCControllerButtonInput
    /**
     * The primary menu button element that players use to enter the main menu and pause the game.
     */
    buttonMenu: GameController.GCControllerButtonInput
    /**
     * The controller’s secondary menu button element.
     */
    buttonOptions: GameController.GCControllerButtonInput
    /**
     * The main menu button element that players use to enter the secondary menu and pause the game.
     */
    buttonHome: GameController.GCControllerButtonInput
    /**
     * The controller’s left thumbstick element.
     */
    leftThumbstick: GameController.GCControllerDirectionPad
    /**
     * The controller’s right thumbstick element.
     */
    rightThumbstick: GameController.GCControllerDirectionPad
    /**
     * The controller’s left shoulder button element.
     */
    leftShoulder: GameController.GCControllerButtonInput
    /**
     * The controller’s right shoulder button element.
     */
    rightShoulder: GameController.GCControllerButtonInput
    /**
     * The controller’s left trigger element.
     */
    leftTrigger: GameController.GCControllerButtonInput
    /**
     * The controller’s right trigger element.
     */
    rightTrigger: GameController.GCControllerButtonInput
    /**
     * The button on the left thumbstick of the controller.
     */
    leftThumbstickButton: GameController.GCControllerButtonInput
    /**
     * The button on the right thumbstick of the controller.
     */
    rightThumbstickButton: GameController.GCControllerButtonInput
    /**
     * Copies the input values from a specified extended gamepad to a snapshot of an extended gamepad.
     * @paramLabel _
     */
    setStateFrom(param1: GameController.GCExtendedGamepad): void;
    constructor();
}