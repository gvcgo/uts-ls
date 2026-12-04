export * from "./SubscriptionType"
export * from "./NotificationInfo"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An abstract base class for subscriptions.
 */
export class CKSubscription extends ObjectiveC.NSObject{
    /**
     * The behavior that a subscription provides.
     */
    subscriptionType: CloudKit.CKSubscription.SubscriptionType
    /**
     * The configuration for a subscription’s push notifications.
     */
    notificationInfo: CloudKit.CKSubscription.NotificationInfo
    /**
     * The subscription’s unique identifier.
     */
    subscriptionID: Swift.String
}