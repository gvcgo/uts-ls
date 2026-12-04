export * from "./SensorLocation"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

/**
 * Encapsulated measurements of the attitude, rotation rate, and acceleration of a device.
 */
export class CMDeviceMotion extends CoreMotion.CMLogItem{
    /**
     * The attitude of the device.
     */
    attitude: CoreMotion.CMAttitude
    /**
     * The rotation rate of the device.
     */
    rotationRate: CoreMotion.CMRotationRate
    /**
     * The gravity acceleration vector expressed in the device's reference frame.
     */
    gravity: CoreMotion.CMAcceleration
    /**
     * The acceleration that the user is giving to the device. 
     */
    userAcceleration: CoreMotion.CMAcceleration
    /**
     * Returns the magnetic field vector with respect to the device.
     */
    magneticField: CoreMotion.CMCalibratedMagneticField
    /**
     * The heading angle (measured in degrees) relative to the current reference frame.
     */
    heading: Swift.Double
    /**
     * The location of the sensors that compute the device-motion data.
     */
    sensorLocation: CoreMotion.CMDeviceMotion.SensorLocation
    constructor();
}