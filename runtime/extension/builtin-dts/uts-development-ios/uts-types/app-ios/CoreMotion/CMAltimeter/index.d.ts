import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';

/**
 * An object that initiates the delivery of altitude-related changes.
 */
export class CMAltimeter extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value indicating whether the current device supports generating data for relative altitude changes.
     */
    static isRelativeAltitudeAvailable(): Swift.Bool;
    /**
     * Returns a value indicating whether the app is authorized to retrieve altimeter data. 
     */
    static authorizationStatus(): CoreMotion.CMAuthorizationStatus;
    /**
     * Starts the delivery of relative altitude data to the specified handler.
     * @paramLabel to
     * @paramLabel withHandler
     */
    startRelativeAltitudeUpdates(to: Foundation.OperationQueue, withHandler: (param0: [CoreMotion.CMAltitudeData, Error])=> void): void;
    /**
     * Stops the delivery of relative altitude data for the altimeter object.
     */
    stopRelativeAltitudeUpdates(): void;
    /**
     * Returns a Boolean value indicating whether the current device reports changes in the absolute altitude.
     */
    static isAbsoluteAltitudeAvailable(): Swift.Bool;
    /**
     * Starts the delivery of absolute altitude data to the specified handler.
     * @paramLabel to
     * @paramLabel withHandler
     */
    startAbsoluteAltitudeUpdates(to: Foundation.OperationQueue, withHandler: (param0: [CoreMotion.CMAbsoluteAltitudeData, Error])=> void): void;
    /**
     * Stops the delivery of absolute altitude data for this altimeter object.
     */
    stopAbsoluteAltitudeUpdates(): void;
    constructor();
}