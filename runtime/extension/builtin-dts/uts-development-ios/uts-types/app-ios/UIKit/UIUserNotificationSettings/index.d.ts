import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The types of notifications that can be displayed to the user by your app.
 */
export class UIUserNotificationSettings extends ObjectiveC.NSObject{
    /**
     * Creates and returns a settings object that you can use to register your requested notification and action types.
     * @paramLabel types
     * @paramLabel categories
     */
    constructor(types: UIKit.UIUserNotificationType, categories: Swift.Set<UIKit.UIUserNotificationCategory>);
    /**
     * A bitmask of the notification types that your app is allowed to use.
     */
    types: UIKit.UIUserNotificationType
    /**
     * The app’s registered groups of actions. 
     */
    categories: Swift.Set<UIKit.UIUserNotificationCategory>
    /**
     * Creates and returns a settings object that you can use to register your requested notification and action types.
     */
    constructor();
}