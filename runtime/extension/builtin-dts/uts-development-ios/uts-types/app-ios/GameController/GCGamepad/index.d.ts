import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';

/**
 * The standard set of gamepad controls. 
 */
export class GCGamepad extends GameController.GCPhysicalInputProfile{
    /**
     * The controller this profile is associated with.
     */
    controller: GameController.GCController
    /**
     * A block called when any element in the profile changes.
     */
    valueChangedHandler: (param0: [GameController.GCGamepad, GameController.GCControllerElement])=> void
    /**
     * Saves a snapshot of all of the profile’s elements.
     */
    saveSnapshot(): GameController.GCGamepadSnapshot;
    /**
     * The D-pad element.
     */
    dpad: GameController.GCControllerDirectionPad
    /**
     * The bottom face button.
     */
    buttonA: GameController.GCControllerButtonInput
    /**
     * The right face button.
     */
    buttonB: GameController.GCControllerButtonInput
    /**
     * The left face button.
     */
    buttonX: GameController.GCControllerButtonInput
    /**
     * The top face button.
     */
    buttonY: GameController.GCControllerButtonInput
    /**
     * The left shoulder button element.
     */
    leftShoulder: GameController.GCControllerButtonInput
    /**
     * The right shoulder button element.
     */
    rightShoulder: GameController.GCControllerButtonInput
    constructor();
}