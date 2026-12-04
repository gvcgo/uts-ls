import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';

/**
 * An object for fetching the system-generated live walking data. 
 */
export class CMPedometer extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value indicating whether step counting is available on the current device.
     */
    static isStepCountingAvailable(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether distance estimation is available on the current device.
     */
    static isDistanceAvailable(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether floor counting is available on the current device.
     */
    static isFloorCountingAvailable(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether pace information is available on the current device.
     */
    static isPaceAvailable(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether cadence information is available on the current device.
     */
    static isCadenceAvailable(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether pedometer events are available on the current device.
     */
    static isPedometerEventTrackingAvailable(): Swift.Bool;
    /**
     * Returns a value indicating whether the app is authorized to gather pedometer data. 
     */
    static authorizationStatus(): CoreMotion.CMAuthorizationStatus;
    /**
     * Retrieves the data between the specified start and end dates.
     * @paramLabel from
     * @paramLabel to
     * @paramLabel withHandler
     */
    queryPedometerData(from: Foundation.Date, to: Foundation.Date, withHandler: (param0: [CoreMotion.CMPedometerData, Error])=> void): void;
    /**
     * Starts the delivery of recent pedestrian-related data to your app. 
     * @paramLabel from
     * @paramLabel withHandler
     */
    startUpdates(from: Foundation.Date, withHandler: (param0: [CoreMotion.CMPedometerData, Error])=> void): void;
    /**
     * Stops the delivery of recent pedestrian data updates to your app. 
     */
    stopUpdates(): void;
    /**
     * Starts the delivery of pedometer events to your app.
     * @paramLabel handler
     */
    startEventUpdates(handler: (param0: [CoreMotion.CMPedometerEvent, Error])=> void): void;
    /**
     * Stops the delivery of pedometer events to your app.
     */
    stopEventUpdates(): void;
    constructor();
}