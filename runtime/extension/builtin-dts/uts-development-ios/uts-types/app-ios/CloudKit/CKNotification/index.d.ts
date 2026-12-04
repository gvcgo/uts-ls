export * from "./NotificationType"
export * from "./ID"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * The abstract base class for CloudKit notifications.
 */
export class CKNotification extends ObjectiveC.NSObject{
    /**
     * Creates a new notification using the specified payload data.
     * @paramLabel fromRemoteNotificationDictionary
     */
    constructor(fromRemoteNotificationDictionary: );
    /**
     * The type of event that generates the notification.
     */
    notificationType: CloudKit.CKNotification.NotificationType
    /**
     * The notification’s ID.
     */
    notificationID: CloudKit.CKNotification.ID
    /**
     * The ID of the container with the content that triggers the notification.
     */
    containerIdentifier: Swift.String
    /**
     * The ID of the user record that creates the subscription that generates the push notification.
     */
    subscriptionOwnerUserRecordID: CloudKit.CKRecord.ID
    /**
     * A Boolean value that indicates whether the system removes some push notification content before delivery.
     */
    isPruned: Swift.Bool
    /**
     * The notification’s alert body.
     */
    alertBody: Swift.String
    /**
     * The key that identifies the localized text for the alert body. 
     */
    alertLocalizationKey: Swift.String
    /**
     * The fields for building a notification’s alert.
     */
    alertLocalizationArgs: Swift.String[]
    /**
     * The notification’s title.
     */
    title: Swift.String
    /**
     * The key that identifies the localized string for the notification’s title.
     */
    titleLocalizationKey: Swift.String
    /**
     * The fields for building a notification’s title.
     */
    titleLocalizationArgs: Swift.String[]
    /**
     * The notification’s subtitle. 
     */
    subtitle: Swift.String
    /**
     * The key that identifies the localized string for the notification’s subtitle.
     */
    subtitleLocalizationKey: Swift.String
    /**
     * The fields for building a notification’s subtitle.
     */
    subtitleLocalizationArgs: Swift.String[]
    /**
     * The key that identifies the localized string for the notification’s action.
     */
    alertActionLocalizationKey: Swift.String
    /**
     * The filename of an image to use as a launch image.
     */
    alertLaunchImage: Swift.String
    /**
     * The value that the app icon’s badge displays. 
     */
    badge: Foundation.NSNumber
    /**
     * The name of the sound file to play when a notification arrives.
     */
    soundName: Swift.String
    /**
     * The name of the action group that corresponds to this notification.
     */
    category: Swift.String
    /**
     * The ID of the subscription that triggers the notification.
     */
    subscriptionID: Swift.String
}