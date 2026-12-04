import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * The locations of haptic actuators on a game controller.
 */
export class GCDeviceHaptics extends ObjectiveC.NSObject{
    /**
     * The locations of haptic actuators on the device.
     */
    supportedLocalities: Swift.Set<GameController.GCHapticsLocality>
}