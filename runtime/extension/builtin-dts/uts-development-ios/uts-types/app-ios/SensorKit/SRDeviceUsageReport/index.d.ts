export * from "./CategoryKey"
export * from "./WebUsage"
export * from "./NotificationUsage"
export * from "./ApplicationUsage"

import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Swift from 'Swift';

/**
 * The frequency and relative duration that the user uses their device, particular Apple apps, or websites.
 */
export class SRDeviceUsageReport extends ObjectiveC.NSObject{
    /**
     * The duration that the report spans.
     */
    duration: Swift.Double
    /**
     * The usage time of apps per category.
     */
    applicationUsageByCategory: 
    /**
     * The frequency of notifications per category.
     */
    notificationUsageByCategory: 
    /**
     * The amount of time the user accesses domains per category.
     */
    webUsageByCategory: 
    /**
     * The total number of screen wakes for the device.
     */
    totalScreenWakes: Swift.Int
    /**
     * The total number of unlocks for the device.
     */
    totalUnlocks: Swift.Int
    /**
     * The duration of time the device is in an unlocked state.
     */
    totalUnlockDuration: Swift.Double
    constructor();
}