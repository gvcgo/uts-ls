import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A single piece of accelerometer data that was recorded by the device.  
 */
export class CMRecordedAccelerometerData extends CoreMotion.CMAccelerometerData{
    /**
     * The unique identifier for the accelerometer data.
     */
    identifier: Swift.UInt64
    /**
     * The wall clock time when the sensor sample was recorded.
     */
    startDate: Foundation.Date
    constructor();
}