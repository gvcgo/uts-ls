export * from "./AuthorizationStatus"

import * as ObjectiveC from 'ObjectiveC';
import * as AppTrackingTransparency from 'AppTrackingTransparency';

/**
 * A class that provides a tracking authorization request and the tracking authorization status of the app.
 */
export class ATTrackingManager extends ObjectiveC.NSObject{
    /**
     * The authorization status that is current for the calling application.
     */
    static trackingAuthorizationStatus: AppTrackingTransparency.ATTrackingManager.AuthorizationStatus
    /**
     * The request for user authorization to access app-related data.
     * @paramLabel completionHandler
     */
    static requestTrackingAuthorization(completionHandler: (param0: (AppTrackingTransparency.ATTrackingManager.AuthorizationStatus))=> void): void;
    /**
     * The request for user authorization to access app-related data.
     */
    static requestTrackingAuthorization(): AppTrackingTransparency.ATTrackingManager.AuthorizationStatus;
}