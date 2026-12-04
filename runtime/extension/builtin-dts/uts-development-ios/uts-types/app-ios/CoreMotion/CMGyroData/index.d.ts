import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';

/**
 * A single measurement of the device’s rotation rate.
 */
export class CMGyroData extends CoreMotion.CMLogItem{
    /**
     * The rotation rate as measured by the device’s gyroscope.
     */
    rotationRate: CoreMotion.CMRotationRate
    constructor();
}