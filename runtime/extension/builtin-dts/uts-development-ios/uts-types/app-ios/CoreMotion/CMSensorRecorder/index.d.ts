import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';

/**
 * An object that gathers and retrieves accelerometer data from a device.
 */
export class CMSensorRecorder extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value indicating whether accelerometer recording is supported on the current device.
     */
    static isAccelerometerRecordingAvailable(): Swift.Bool;
    /**
     * Returns a value indicating whether the app is authorized to record sensor data.
     */
    static authorizationStatus(): CoreMotion.CMAuthorizationStatus;
    /**
     * Returns a Boolean value indicating whether the app is authorized to record sensor data.
     */
    static isAuthorizedForRecording(): Swift.Bool;
    /**
     * Retrieves the accelerometer data collected between the specified dates.  
     * @paramLabel from
     * @paramLabel to
     */
    accelerometerData(from: Foundation.Date, to: Foundation.Date): CoreMotion.CMSensorDataList;
    /**
     * Begins recording accelerometer data for the specified period of time.
     * @paramLabel forDuration
     */
    recordAccelerometer(forDuration: Swift.Double): void;
    constructor();
}