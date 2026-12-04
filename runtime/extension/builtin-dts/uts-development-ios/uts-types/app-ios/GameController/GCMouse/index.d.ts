import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';

/**
 * An object that represents a physical mouse connected to a device.
 */
export class GCMouse extends ObjectiveC.NSObject{
    /**
     * The controller profile for the mouse device.
     */
    mouseInput: GameController.GCMouseInput
    /**
     * The most recent mouse that the user connects.
     */
    static current: GameController.GCMouse
    /**
     * Returns any mice that the user connects to the device.
     */
    static mice(): GameController.GCMouse[];
    constructor();
}