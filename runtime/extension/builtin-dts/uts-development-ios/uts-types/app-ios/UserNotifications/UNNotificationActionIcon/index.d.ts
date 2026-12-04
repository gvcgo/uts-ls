import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * An icon associated with an action.
 */
export class UNNotificationActionIcon extends ObjectiveC.NSObject{
    /**
     * Creates an action icon based on an image in your app’s bundle, preferably in an asset catalog.
     * @paramLabel templateImageName
     */
    constructor(templateImageName: Swift.String);
    /**
     * Creates an action icon based on an image in your app’s bundle, preferably in an asset catalog.
     * @paramLabel systemImageName
     */
    constructor(systemImageName: Swift.String);
}