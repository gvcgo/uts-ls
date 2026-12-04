export * from "./PushTokenUpdates"
export * from "./ContentStateUpdates"
export * from "./ActivityStateUpdates"
export * from "./ActivityUpdates"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Attributes from 'Attributes';
import * as ActivityKit from 'ActivityKit';

export class Activity<Attributes>{
    /**
     * @paramLabel attributes
     * @paramLabel contentState
     * @paramLabel pushType
     */
    static request<Attributes>(attributes: Attributes, contentState: Attributes.ContentState, pushType: ActivityKit.PushType): ActivityKit.Activity<Attributes>;
    static activities: ActivityKit.Activity<Attributes>[]
    static activityUpdates: ActivityKit.Activity
    id: Swift.String
    activityState: ActivityKit.ActivityState
    activityStateUpdates: ActivityKit.Activity
    contentState: Attributes.ContentState
    contentStateUpdates: ActivityKit.Activity
    pushToken: Foundation.Data
    pushTokenUpdates: ActivityKit.Activity
    attributes: Attributes
    /**
     * @paramLabel using
     */
    update<Attributes>(using: Attributes.ContentState): void;
    /**
     * @paramLabel using
     * @paramLabel alertConfiguration
     */
    update<Attributes>(using: Attributes.ContentState, alertConfiguration: ActivityKit.AlertConfiguration): void;
    /**
     * @paramLabel using
     * @paramLabel dismissalPolicy
     */
    end<Attributes>(using: Attributes.ContentState, dismissalPolicy: ActivityKit.ActivityUIDismissalPolicy): void;
}