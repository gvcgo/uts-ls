import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Information about custom actions that your app can perform in response to a local or push notification.
 */
export class UIUserNotificationCategory extends ObjectiveC.NSObject{
    /**
     * Creates an action group from data in an unarchiver.
     */
    constructor();
    /**
     * Creates an action group from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The name of the action group. 
     */
    identifier: Swift.String
    /**
     * Returns the actions to be displayed for the given notification context. 
     * @paramLabel for
     */
    actions(_for: UIKit.UIUserNotificationActionContext): UIKit.UIUserNotificationAction[];
}