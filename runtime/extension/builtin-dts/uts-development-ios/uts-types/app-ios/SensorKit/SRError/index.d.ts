export * from "./Code"

import * as Swift from 'Swift';
import * as SensorKit from 'SensorKit';
import * as Foundation from 'Foundation';

/**
 * An error that SensorKit reports.
 */
export class SRError{
    _nsError: Foundation.NSError
    /**
     * Initializes an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A string that indicates the Core Foundation error domain.
     */
    static errorDomain: Swift.String
    /**
     * Occurs when the app lacks the required entitlement.
     */
    static invalidEntitlement: SensorKit.SRError.Code
    /**
     * Occurs when the user declines sensor access in the Settings app.
     */
    static noAuthorization: SensorKit.SRError.Code
    /**
     * Occurs when the app can't access the sensor's data.
     */
    static dataInaccessible: SensorKit.SRError.Code
    /**
     * Occurs when the app misconfigures a fetch request.
     */
    static fetchRequestInvalid: SensorKit.SRError.Code
    /**
     * Occurs when the user cancels the sensor approval workflow.
     */
    static promptDeclined: SensorKit.SRError.Code
}