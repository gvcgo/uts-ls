import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';

/**
 * The colored light on a device.
 */
export class GCDeviceLight extends ObjectiveC.NSObject{
    /**
     * The color of a device’s light.
     */
    color: GameController.GCColor
}