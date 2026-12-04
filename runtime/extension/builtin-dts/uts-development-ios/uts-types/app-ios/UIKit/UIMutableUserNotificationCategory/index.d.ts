import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * Information about custom actions that your app can perform in response to a local or push notification.
 */
export class UIMutableUserNotificationCategory extends UIKit.UIUserNotificationCategory{
    /**
     * The name of the action group.
     */
    identifier: Swift.String
    /**
     * Sets the actions to display for different alert styles. 
     * @paramLabel _
     * @paramLabel for
     */
    setActions(param1: UIKit.UIUserNotificationAction[], _for: UIKit.UIUserNotificationActionContext): void;
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}