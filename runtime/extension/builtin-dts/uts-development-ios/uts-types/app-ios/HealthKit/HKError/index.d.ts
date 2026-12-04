export * from "./Code"

import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';
import * as Foundation from 'Foundation';

/**
 * An error returned from a HealthKit method.
 */
export class HKError{
    _nsError: Foundation.NSError
    /**
     * Creates a HealthKit error from a code and user info dictionary.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for all HealthKit errors.
     */
    static errorDomain: Swift.String
    /**
     * No error occurred.
     */
    static noError: HealthKit.HKError.Code
    /**
     * The user accessed HealthKit on an unsupported device.
     */
    static errorHealthDataUnavailable: HealthKit.HKError.Code
    /**
     * A Mobile Device Management (MDM) profile restricts the use of HealthKit on this device. 
     */
    static errorHealthDataRestricted: HealthKit.HKError.Code
    /**
     * The app passed an invalid argument to the HealthKit API.
     */
    static errorInvalidArgument: HealthKit.HKError.Code
    /**
     * The user hasn’t given the app permission to save data.
     */
    static errorAuthorizationDenied: HealthKit.HKError.Code
    /**
     * The app hasn’t yet asked the user for the authorization required to complete the task.
     */
    static errorAuthorizationNotDetermined: HealthKit.HKError.Code
    /**
     * The HealthKit data is unavailable because it’s protected and the device is locked.
     */
    static errorDatabaseInaccessible: HealthKit.HKError.Code
    /**
     * The user canceled the operation.
     */
    static errorUserCanceled: HealthKit.HKError.Code
    /**
     * Another app started a workout session.
     */
    static errorAnotherWorkoutSessionStarted: HealthKit.HKError.Code
    /**
     * The user exited your application while a workout session was running.
     */
    static errorUserExitedWorkoutSession: HealthKit.HKError.Code
    /**
     * The user hasn’t granted the application authorization to access all the required clinical record types.
     */
    static errorRequiredAuthorizationDenied: HealthKit.HKError.Code
    /**
     * Data is unavailable for the requested query and predicate.
     */
    static errorNoData: HealthKit.HKError.Code
}