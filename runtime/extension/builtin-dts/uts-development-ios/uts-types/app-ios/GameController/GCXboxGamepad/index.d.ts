import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';

/**
 * A controller profile that supports the Xbox controller.
 */
export class GCXboxGamepad extends GameController.GCExtendedGamepad{
    /**
     * The controller’s paddle 1 button element, which has a P1 label on the back of the controller.
     */
    paddleButton1: GameController.GCControllerButtonInput
    /**
     * The paddle 2 button element, which has a P2 label on the back of the controller.
     */
    paddleButton2: GameController.GCControllerButtonInput
    /**
     * The paddle 3 button element, which has a P3 label on the back of the controller.
     */
    paddleButton3: GameController.GCControllerButtonInput
    /**
     * The paddle 4 button element, which has a P4 label on the back of the controller.
     */
    paddleButton4: GameController.GCControllerButtonInput
    /**
     * The share button on an Xbox Series X|S controller or later.
     */
    buttonShare: GameController.GCControllerButtonInput
    constructor();
}