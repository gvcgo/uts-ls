export * from "./Code"

import * as Swift from 'Swift';
import * as ExposureNotification from 'ExposureNotification';
import * as Foundation from 'Foundation';

/**
 * Errors that the exposure notification framework issues.
 */
export class ENError{
    _nsError: Foundation.NSError
    /**
     * Creates an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A domain for the error.
     */
    static errorDomain: Swift.String
    /**
     * Failure has an unknown cause.
     */
    static unknown: ExposureNotification.ENError.Code
    /**
     * The parameter is missing or incorrect.
     */
    static badParameter: ExposureNotification.ENError.Code
    /**
     * Process of calling is not entitled.
     */
    static notEntitled: ExposureNotification.ENError.Code
    /**
     * The user has denied access to the notification framework.
     */
    static notAuthorized: ExposureNotification.ENError.Code
    /**
     * Operation is not supported.
     */
    static unsupported: ExposureNotification.ENError.Code
    /**
     * A call to invalidate before the operation completes normally.
     */
    static invalidated: ExposureNotification.ENError.Code
    /**
     * Bluetooth is turned off.
     */
    static bluetoothOff: ExposureNotification.ENError.Code
    /**
     * The storage is insufficient to enable notifications.
     */
    static insufficientStorage: ExposureNotification.ENError.Code
    /**
     * Notification is not enabled.
     */
    static notEnabled: ExposureNotification.ENError.Code
    /**
     * The API use is incorrect.
     */
    static apiMisuse: ExposureNotification.ENError.Code
    /**
     * A bug in the internal notification framework.
     */
    static internal: ExposureNotification.ENError.Code
    /**
     * The memory is insufficient to perform the operation.
     */
    static insufficientMemory: ExposureNotification.ENError.Code
    /**
     * API calls are too frequent.
     */
    static rateLimited: ExposureNotification.ENError.Code
    /**
     * Exposure notification is disabled due to system policies.
     */
    static restricted: ExposureNotification.ENError.Code
    /**
     * A file is formated incorrectly. 
     */
    static badFormat: ExposureNotification.ENError.Code
    /**
     * The user must unlock the device before it can access data.
     */
    static dataInaccessible: ExposureNotification.ENError.Code
    /**
     * The system can’t determine whether the user is traveling.
     */
    static travelStatusNotAvailable: ExposureNotification.ENError.Code
}