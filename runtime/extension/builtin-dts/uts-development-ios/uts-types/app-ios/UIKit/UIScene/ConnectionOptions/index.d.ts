import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as UserNotifications from 'UserNotifications';
import * as Swift from 'Swift';

export namespace UIScene{
    /**
     * A data object containing information about the reasons why UIKit created the scene.
     */
    export class ConnectionOptions extends ObjectiveC.NSObject{
        /**
         * The URLs to open, along with metadata specifying how to open them. 
         */
        urlContexts: Swift.Set<UIKit.UIOpenURLContext>
        /**
         * The bundle ID of the app that originated the request.
         */
        sourceApplication: Swift.String
        /**
         * The type of the pending Handoff activity.
         */
        handoffUserActivityType: Swift.String
        /**
         * Information about user activities that you can use to configure your scene's interface.
         */
        userActivities: Swift.Set<Foundation.NSUserActivity>
        /**
         * A person’s response to one of your app’s notifications.
         */
        notificationResponse: UserNotifications.UNNotificationResponse
        /**
         * The user-selected action to perform.
         */
        shortcutItem: UIKit.UIApplicationShortcutItem
    }
}