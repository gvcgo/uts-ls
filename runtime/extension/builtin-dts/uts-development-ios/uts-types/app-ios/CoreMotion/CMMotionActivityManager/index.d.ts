import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';

/**
 * An object that manages access to the motion data stored by the device. 
 */
export class CMMotionActivityManager extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean indicating whether motion data is available on the current device. 
     */
    static isActivityAvailable(): Swift.Bool;
    /**
     * Returns a value indicating whether the app is authorized to retrieve stored motion data. 
     */
    static authorizationStatus(): CoreMotion.CMAuthorizationStatus;
    /**
     * Gathers and returns historical motion data for the specified time period
     * @paramLabel from
     * @paramLabel to
     * @paramLabel to
     * @paramLabel withHandler
     */
    queryActivityStarting(from: Foundation.Date, to: Foundation.Date, to: Foundation.OperationQueue, withHandler: (param0: [CoreMotion.CMMotionActivity[], Error])=> void): void;
    /**
     * Starts the delivery of current motion data updates to your app.
     * @paramLabel to
     * @paramLabel withHandler
     */
    startActivityUpdates(to: Foundation.OperationQueue, withHandler: (param0: (CoreMotion.CMMotionActivity))=> void): void;
    /**
     * Stops the delivery of motion updates to your app
     */
    stopActivityUpdates(): void;
    constructor();
}