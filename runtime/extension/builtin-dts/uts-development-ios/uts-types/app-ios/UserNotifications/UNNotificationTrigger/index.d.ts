import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * The common behavior for subclasses that trigger the delivery of a local or remote notification.
 */
export class UNNotificationTrigger extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating whether the system reschedules the notification after it’s delivered.
     */
    repeats: Swift.Bool
}