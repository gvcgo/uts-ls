import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A modifiable version of the user notification action class.
 */
export class UIMutableUserNotificationAction extends UIKit.UIUserNotificationAction{
    /**
     * The string that you use internally to identify the action.
     */
    identifier: Swift.String
    /**
     * The localized string to use as the button title for the action. 
     */
    title: Swift.String
    /**
     * The custom behavior (if any) that the action supports. 
     */
    behavior: UIKit.UIUserNotificationActionBehavior
    /**
     * A dictionary of additional parameters to include with the action.
     */
    parameters: 
    /**
     * The mode in which to run the app when the action is performed.
     */
    activationMode: UIKit.UIUserNotificationActivationMode
    /**
     * A Boolean value indicating whether the user must unlock the device before the action is performed.
     */
    isAuthenticationRequired: Swift.Bool
    /**
     * A Boolean value indicating whether the action is destructive.
     */
    isDestructive: Swift.Bool
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}