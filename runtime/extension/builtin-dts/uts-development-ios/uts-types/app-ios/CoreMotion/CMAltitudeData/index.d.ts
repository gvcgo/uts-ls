import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';

/**
 * Data for a recorded change in altitude.
 */
export class CMAltitudeData extends CoreMotion.CMLogItem{
    /**
     * The change in altitude (in meters) since the first reported event.
     */
    relativeAltitude: Foundation.NSNumber
    /**
     * The recorded pressure, in kilopascals.
     */
    pressure: Foundation.NSNumber
    constructor();
}