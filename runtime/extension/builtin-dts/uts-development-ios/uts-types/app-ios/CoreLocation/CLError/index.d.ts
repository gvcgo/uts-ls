export * from "./Code"

import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';

/**
 * A Core Location error.
 */
export class CLError{
    _nsError: Foundation.NSError
    /**
     * Creates a Core Location error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain that the framework uses when issuing errors.
     */
    static errorDomain: Swift.String
    /**
     * A constant that indicates the location manager was unable to obtain a location value right now.
     */
    static locationUnknown: CoreLocation.CLError.Code
    /**
     * A constant that indicates the user denied access to the location service.
     */
    static denied: CoreLocation.CLError.Code
    /**
     * A constant that indicates the network was unavailable or a network error occurred.
     */
    static network: CoreLocation.CLError.Code
    /**
     * A constant that indicates the location manager can’t determine the heading.
     */
    static headingFailure: CoreLocation.CLError.Code
    /**
     * A constant that indicates the user denied access to the region monitoring service.
     */
    static regionMonitoringDenied: CoreLocation.CLError.Code
    /**
     * A constant that indicates the location manager failed to monitor a registered region.
     */
    static regionMonitoringFailure: CoreLocation.CLError.Code
    /**
     * A constant that indicates Core Location couldn’t initialize the region monitoring feature immediately.
     */
    static regionMonitoringSetupDelayed: CoreLocation.CLError.Code
    /**
     * A constant that indicates Core Location will deliver events but they may be delayed.
     */
    static regionMonitoringResponseDelayed: CoreLocation.CLError.Code
    /**
     * A constant that indicates the geocode request yielded no result.
     */
    static geocodeFoundNoResult: CoreLocation.CLError.Code
    /**
     * A constant that indicates the geocode request yielded a partial result.
     */
    static geocodeFoundPartialResult: CoreLocation.CLError.Code
    /**
     * A constant that indicates the geocode request was canceled.
     */
    static geocodeCanceled: CoreLocation.CLError.Code
    /**
     * A constant that indicates the location manager didn’t enter deferred mode for an unknown reason.
     */
    static deferredFailed: CoreLocation.CLError.Code
    /**
     * A constant that indicates the location manager didn’t enter deferred mode because location updates were already disabled or paused.
     */
    static deferredNotUpdatingLocation: CoreLocation.CLError.Code
    /**
     * A constant that indicates deferred mode isn’t supported for the requested accuracy.
     */
    static deferredAccuracyTooLow: CoreLocation.CLError.Code
    /**
     * A constant that indicates deferred mode doesn’t support distance filters.
     */
    static deferredDistanceFiltered: CoreLocation.CLError.Code
    /**
     * A constant that indicates your app or the location manager canceled the request for deferred updates.
     */
    static deferredCanceled: CoreLocation.CLError.Code
    /**
     * A constant that indicates ranging is disabled.
     */
    static rangingUnavailable: CoreLocation.CLError.Code
    /**
     * A constant that indicates a general ranging error occurred.
     */
    static rangingFailure: CoreLocation.CLError.Code
    /**
     * A constant that indicates the user didn’t grant the requested temporary authorization.
     */
    static promptDeclined: CoreLocation.CLError.Code
    static historicalLocationError: CoreLocation.CLError.Code
    /**
     * A region that location services can monitor more effectively.
     */
    alternateRegion: CoreLocation.CLRegion
}