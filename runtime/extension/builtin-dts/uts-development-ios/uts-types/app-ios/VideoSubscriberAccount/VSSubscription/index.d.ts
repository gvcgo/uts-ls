import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';
import * as Foundation from 'Foundation';

/**
 * An object that describes a subscriber’s access to content.
 */
export class VSSubscription extends ObjectiveC.NSObject{
    /**
     * The date when the user’s subscription expires.
     */
    expirationDate: Foundation.Date
    /**
     * The subscriber’s level of access to your catalog of content.
     */
    accessLevel: VideoSubscriberAccount.VSSubscriptionAccessLevel
    /**
     * A list of content from your catalog that the subscriber can access.
     */
    tierIdentifiers: 
    /**
     * The subscriber’s billing group.
     */
    billingIdentifier: Swift.String
    constructor();
}