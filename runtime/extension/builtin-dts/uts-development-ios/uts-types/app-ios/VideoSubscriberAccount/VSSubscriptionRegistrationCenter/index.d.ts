import * as ObjectiveC from 'ObjectiveC';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';

/**
 * An object that stores subscription information that the system provides to the Apple TV app.
 */
export class VSSubscriptionRegistrationCenter extends ObjectiveC.NSObject{
    static default(): VideoSubscriberAccount.VSSubscriptionRegistrationCenter;
    /**
     * Sets the subscription information for the current user.
     * @paramLabel _
     */
    setCurrentSubscription(param1: VideoSubscriberAccount.VSSubscription): void;
    constructor();
}