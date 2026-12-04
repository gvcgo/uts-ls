import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SensorKit from 'SensorKit';

/**
 * A representation of a device that provides sample data.
 */
export class SRDevice extends ObjectiveC.NSObject{
    /**
     * The device that runs the app.
     */
    static current: SensorKit.SRDevice
    /**
     * The framework-defined name of the device.
     */
    name: Swift.String
    /**
     * The user-defined name of the device.
     */
    model: Swift.String
    /**
     * The device’s operating system.
     */
    systemName: Swift.String
    /**
     * The device’s operating system version.
     */
    systemVersion: Swift.String
    constructor();
}