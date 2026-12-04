import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';

/**
 * A data sample from the device's three accelerometers. 
 */
export class CMAccelerometerData extends CoreMotion.CMLogItem{
    /**
     * The acceleration measured by the accelerometer.
     */
    acceleration: CoreMotion.CMAcceleration
    constructor();
}