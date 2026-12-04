import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A controller profile that uses the keyboard as the input device.
 */
export class GCKeyboardInput extends GameController.GCPhysicalInputProfile{
    /**
     * The block that the profile calls when the user presses a key.
     */
    keyChangedHandler: (param0: [GameController.GCKeyboardInput, GameController.GCControllerButtonInput, GameController.GCKeyCode, Swift.Bool])=> void
    /**
     * A Boolean value that indicates whether the user is pressing any of the keys.
     */
    isAnyKeyPressed: Swift.Bool
    /**
     * Returns the button element for the specified key code.
     * @paramLabel forKeyCode
     */
    button(forKeyCode: GameController.GCKeyCode): GameController.GCControllerButtonInput;
    constructor();
}