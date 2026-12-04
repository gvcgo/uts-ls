import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';

/**
 * Measurements of the Earth's magnetic field relative to the device.
 */
export class CMMagnetometerData extends CoreMotion.CMLogItem{
    /**
     * Returns the magnetic field measured by the magnetometer.
     */
    magneticField: CoreMotion.CMMagneticField
    constructor();
}