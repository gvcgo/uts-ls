import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A controller profile that tracks input from a mouse.
 */
export class GCMouseInput extends GameController.GCPhysicalInputProfile{
    /**
     * The block that the profile calls when the mouse moves.
     */
    mouseMovedHandler: (param0: [GameController.GCMouseInput, Swift.Float, Swift.Float])=> void
    /**
     * The location of the directional pad cursor with an undefined range.
     */
    scroll: GameController.GCDeviceCursor
    /**
     * The left button on the mouse.
     */
    leftButton: GameController.GCControllerButtonInput
    /**
     * The optional right button on the mouse.
     */
    rightButton: GameController.GCControllerButtonInput
    /**
     * The optional middle button on the mouse.
     */
    middleButton: GameController.GCControllerButtonInput
    /**
     * The optional additional buttons on the mouse.
     */
    auxiliaryButtons: GameController.GCControllerButtonInput[]
    constructor();
}