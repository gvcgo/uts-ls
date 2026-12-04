import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';
import * as ExposureNotification from 'ExposureNotification';

/**
 * A class that manages exposure notifications.
 */
export class ENManager extends ObjectiveC.NSObject{
    /**
     * The handler that the framework invokes when the app activates a notification manager.
     */
    activityHandler: (param0: (ExposureNotification.ENActivityFlags))=> void
    /**
     * The dispatch queue on which to invoke handlers.
     */
    dispatchQueue: Dispatch.DispatchQueue
    /**
     * A property that indicates the status of exposure notifications. 
     */
    exposureNotificationStatus: ExposureNotification.ENStatus
    /**
     * The handler that the framework invokes when invalidation completes. 
     */
    invalidationHandler: (param0: void)=> void
    /**
     * Prepares the manager for use.
     * @paramLabel completionHandler
     */
    activate(completionHandler: (param0: (Error))=> void): void;
    /**
     * Prepares the manager for use.
     */
    activate(): void;
    /**
     * Stops any outstanding operations and invalidates the manager.
     */
    invalidate(): void;
    /**
     * Obtains information about the user’s travel within an exposure period.
     * @paramLabel completionHandler
     */
    getUserTraveled(completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    userTraveled(): Swift.Bool;
    /**
     * A property that reports the current authorization status of the app, and never prompts the user.
     */
    static authorizationStatus: ExposureNotification.ENAuthorizationStatus
    /**
     * A property that indicates that a user enabled exposure notification.
     */
    exposureNotificationEnabled: Swift.Bool
    /**
     * Enables or disables exposure notification. 
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setExposureNotificationEnabled(param1: Swift.Bool, completionHandler: (param0: (Error))=> void): void;
    /**
     * Enables or disables exposure notification. 
     * @paramLabel _
     */
    setExposureNotificationEnabled(param1: Swift.Bool): void;
    /**
     * Detects exposures using the specified configuration to control the scoring algorithm.
     * @paramLabel configuration
     * @paramLabel completionHandler
     */
    detectExposures(configuration: ExposureNotification.ENExposureConfiguration, completionHandler: (param0: [ExposureNotification.ENExposureDetectionSummary, Error])=> void): Foundation.Progress;
    /**
     * Detects exposures using the specified configuration to control the scoring algorithm.
     * @paramLabel configuration
     * @paramLabel diagnosisKeyURLs
     * @paramLabel completionHandler
     */
    detectExposures(configuration: ExposureNotification.ENExposureConfiguration, diagnosisKeyURLs: Foundation.URL[], completionHandler: (param0: [ExposureNotification.ENExposureDetectionSummary, Error])=> void): Foundation.Progress;
    /**
     * Returns information about each exposure.
     * @paramLabel summary
     * @paramLabel userExplanation
     * @paramLabel completionHandler
     */
    getExposureInfo(summary: ExposureNotification.ENExposureDetectionSummary, userExplanation: Swift.String, completionHandler: (param0: [ExposureNotification.ENExposureInfo[], Error])=> void): Foundation.Progress;
    /**
     * Obtains information from the provided summary about the user’s exposure within a window of time.
     * @paramLabel summary
     * @paramLabel completionHandler
     */
    getExposureWindows(summary: ExposureNotification.ENExposureDetectionSummary, completionHandler: (param0: [ExposureNotification.ENExposureWindow[], Error])=> void): Foundation.Progress;
    /**
     * Requests the temporary exposure keys from the user’s device to share with a server. 
     * @paramLabel completionHandler
     */
    getDiagnosisKeys(completionHandler: (param0: [ExposureNotification.ENTemporaryExposureKey[], Error])=> void): void;
    diagnosisKeys(): ExposureNotification.ENTemporaryExposureKey[];
    /**
     * Requests the temporary exposure keys, including the current key, used by this device for testing.
     * @paramLabel completionHandler
     */
    getTestDiagnosisKeys(completionHandler: (param0: [ExposureNotification.ENTemporaryExposureKey[], Error])=> void): void;
    testDiagnosisKeys(): ExposureNotification.ENTemporaryExposureKey[];
    /**
     * The handler that receives available diagnosis keys after a successful preauthorization.
     */
    diagnosisKeysAvailableHandler: (param0: (ExposureNotification.ENTemporaryExposureKey[]))=> void
    /**
     * Allows users to authorize a one-time release of diagnosis keys within five days of the authorization.
     * @paramLabel completionHandler
     */
    preAuthorizeDiagnosisKeys(completionHandler: (param0: (Error))=> void): void;
    /**
     * Allows users to authorize a one-time release of diagnosis keys within five days of the authorization.
     */
    preAuthorizeDiagnosisKeys(): void;
    /**
     * Requests diagnosis keys after the user authorizes sharing them.
     * @paramLabel completionHandler
     */
    requestPreAuthorizedDiagnosisKeys(completionHandler: (param0: (Error))=> void): void;
    /**
     * Requests diagnosis keys after the user authorizes sharing them.
     */
    requestPreAuthorizedDiagnosisKeys(): void;
    constructor();
}