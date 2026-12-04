import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';

/**
 * An object that represents a physical keyboard connected to a device.
 */
export class GCKeyboard extends ObjectiveC.NSObject{
    /**
     * The controller profile for the keyboard.
     */
    keyboardInput: GameController.GCKeyboardInput
    /**
     * The keyboard currently connected to the device.
     */
    static coalesced: GameController.GCKeyboard
    constructor();
}