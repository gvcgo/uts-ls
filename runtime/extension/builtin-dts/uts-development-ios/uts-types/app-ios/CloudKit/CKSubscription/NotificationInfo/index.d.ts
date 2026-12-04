import * as ObjectiveC from 'ObjectiveC';
import * as CloudKit from 'CloudKit';
import * as Swift from 'Swift';

export namespace CKSubscription{
    /**
     * An object that describes the configuration of a subscription’s push notifications.
     */
    export class NotificationInfo extends ObjectiveC.NSObject{
        /**
         * The text for the notification’s alert.
         */
        alertBody: Swift.String
        /**
         * The key that identifies the localized string for the notification’s alert.
         */
        alertLocalizationKey: Swift.String
        /**
         * The notification’s title.
         */
        title: Swift.String
        /**
         * The key that identifies the localized string for the notification’s title.
         */
        titleLocalizationKey: Swift.String
        /**
         * The notification’s subtitle. 
         */
        subtitle: Swift.String
        /**
         * The key that identifies the localized string for the notification’s subtitle.
         */
        subtitleLocalizationKey: Swift.String
        /**
         * The key that identifies the localized string for the notification’s action. 
         */
        alertActionLocalizationKey: Swift.String
        /**
         * The filename of an image to use as a launch image.
         */
        alertLaunchImage: Swift.String
        /**
         * The filename of the sound file to play when a notification arrives.
         */
        soundName: Swift.String
        /**
         * A Boolean value that determines whether an app’s icon badge increments its value. 
         */
        shouldBadge: Swift.Bool
        /**
         * A Boolean value that indicates whether the push notification includes the content available flag.
         */
        shouldSendContentAvailable: Swift.Bool
        /**
         * A Boolean value that indicates whether the push notification sets the mutable content flag.
         */
        shouldSendMutableContent: Swift.Bool
        /**
         * The name of the action group that corresponds to this notification.
         */
        category: Swift.String
        /**
         * A value that the system uses to coalesce unseen push notifications.
         */
        collapseIDKey: Swift.String
        /**
         * Creates a notification with the specified values.
         */
        constructor();
        /**
         * The fields for building a notification’s alert.
         */
        alertLocalizationArgs: Swift.String[]
        /**
         * The fields for building a notification’s title.
         */
        titleLocalizationArgs: Swift.String[]
        /**
         * The fields for building a notification’s subtitle. 
         */
        subtitleLocalizationArgs: Swift.String[]
        /**
         * The names of fields to include in the push notification’s payload.
         */
        desiredKeys: Swift.String[]
        /**
         * Creates a notification with the specified values.
         * @paramLabel alertBody
         * @paramLabel alertLocalizationKey
         * @paramLabel alertLocalizationArgs
         * @paramLabel title
         * @paramLabel titleLocalizationKey
         * @paramLabel titleLocalizationArgs
         * @paramLabel subtitle
         * @paramLabel subtitleLocalizationKey
         * @paramLabel subtitleLocalizationArgs
         * @paramLabel alertActionLocalizationKey
         * @paramLabel alertLaunchImage
         * @paramLabel soundName
         * @paramLabel desiredKeys
         * @paramLabel shouldBadge
         * @paramLabel shouldSendContentAvailable
         * @paramLabel shouldSendMutableContent
         * @paramLabel category
         * @paramLabel collapseIDKey
         */
        constructor(alertBody: Swift.String, alertLocalizationKey: Swift.String, alertLocalizationArgs: Swift.String[], title: Swift.String, titleLocalizationKey: Swift.String, titleLocalizationArgs: Swift.String[], subtitle: Swift.String, subtitleLocalizationKey: Swift.String, subtitleLocalizationArgs: Swift.String[], alertActionLocalizationKey: Swift.String, alertLaunchImage: Swift.String, soundName: Swift.String, desiredKeys: Swift.String[], shouldBadge: Swift.Bool, shouldSendContentAvailable: Swift.Bool, shouldSendMutableContent: Swift.Bool, category: Swift.String, collapseIDKey: Swift.String);
    }
}