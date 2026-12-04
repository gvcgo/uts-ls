export * from "./Code"

import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';

/**
 * Error codes the location manager returns if starting to monitor for location push notifications fails.
 */
export class CLLocationPushServiceError{
    _nsError: Foundation.NSError
    /**
     * Creates a Location Push Service error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain that the framework uses when issuing errors.
     */
    static errorDomain: Swift.String
    /**
     * An error code that indicates the app was unable to start the location push service for an unknown reason.
     */
    static unknown: CoreLocation.CLLocationPushServiceError.Code
    /**
     * An error code that indicates the app is missing a Location Push Service Extension.
     */
    static missingPushExtension: CoreLocation.CLLocationPushServiceError.Code
    /**
     * An error code that indicates the app is missing an Apple Push Notification service (APNs) environment entitlement.
     */
    static missingPushServerEnvironment: CoreLocation.CLLocationPushServiceError.Code
    /**
     * An error code that indicates the app is missing the entitlement it needs to use the location push service.
     */
    static missingEntitlement: CoreLocation.CLLocationPushServiceError.Code
}