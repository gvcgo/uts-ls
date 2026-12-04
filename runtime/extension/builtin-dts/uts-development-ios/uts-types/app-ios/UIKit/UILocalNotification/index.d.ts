import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A notification that an app can schedule for presentation at a specific date and time.
 */
export class UILocalNotification extends ObjectiveC.NSObject{
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The date and time when the system should deliver the notification.
     */
    fireDate: Foundation.Date
    /**
     * The time zone of the notification’s fire date.
     */
    timeZone: Foundation.TimeZone
    /**
     * The calendar interval at which to reschedule the notification.
     */
    repeatInterval: Foundation.NSCalendar.Unit
    /**
     * The calendar the system should refer to when it reschedules a repeating notification.
     */
    repeatCalendar: Foundation.Calendar
    /**
     * A Boolean value indicating whether crossing a geographic region boundary delivers only one notification.
     */
    regionTriggersOnce: Swift.Bool
    /**
     * The message displayed in the notification alert.
     */
    alertBody: Swift.String
    /**
     * A Boolean value that controls whether the notification shows or hides the alert action.
     */
    hasAction: Swift.Bool
    /**
     * The title of the action button or slider.
     */
    alertAction: Swift.String
    /**
     * Identifies the image used as the launch image when the user taps (or slides) the action button (or slider).
     */
    alertLaunchImage: Swift.String
    /**
     * A short description of the reason for the alert.
     */
    alertTitle: Swift.String
    /**
     * The name of the file containing the sound to play when an alert is displayed.
     */
    soundName: Swift.String
    /**
     * The number to display as the app’s icon badge.
     */
    applicationIconBadgeNumber: Swift.Int
    /**
     * A dictionary for passing custom information to the notified app.
     */
    userInfo: 
    /**
     * The name of a group of actions to display in the alert.
     */
    category: Swift.String
}