export * from "./State"

import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';
import * as Swift from 'Swift';

/**
 * The charge level and state of a device’s battery.
 */
export class GCDeviceBattery extends ObjectiveC.NSObject{
    /**
     * The charge level of a device’s battery.
     */
    batteryLevel: Swift.Float
    /**
     * The state of a device’s battery.
     */
    batteryState: GameController.GCDeviceBattery.State
}