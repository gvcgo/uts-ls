export * from "./Event"

import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Swift from 'Swift';

export namespace SRDeviceUsageReport{
    /**
     * An object that describes notification frequency and the manner in which the user interacts with notifications.
     */
    export class NotificationUsage extends ObjectiveC.NSObject{
        /**
         * The bundle identifier of the app that corresponds to the notification.
         */
        bundleIdentifier: Swift.String
        /**
         * The way that the user interacts with the notification.
         */
        event: SensorKit.SRDeviceUsageReport.NotificationUsage.Event
        constructor();
    }
}