export * from "./ActivityEnablementUpdates"

import * as ActivityKit from 'ActivityKit';
import * as Swift from 'Swift';

export class ActivityAuthorizationInfo{
    areActivitiesEnabled: Swift.Bool
    activityEnablementUpdates: ActivityKit.ActivityAuthorizationInfo.ActivityEnablementUpdates
    constructor();
}