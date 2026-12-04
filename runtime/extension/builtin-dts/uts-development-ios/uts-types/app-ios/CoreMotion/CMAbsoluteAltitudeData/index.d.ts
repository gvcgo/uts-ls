import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';

/**
 * Data that records a change in absolute altitude.
 */
export class CMAbsoluteAltitudeData extends CoreMotion.CMLogItem{
    /**
     * The absolute altitude of the device relative to sea level, measured in meters.
     */
    altitude: Swift.Double
    /**
     * The estimated uncertainty of the altimeter in meters, based on one standard deviation.
     */
    accuracy: Swift.Double
    /**
     * The recommended resolution for the altitude, in meters.
     */
    precision: Swift.Double
    constructor();
}