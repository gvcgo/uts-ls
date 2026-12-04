import * as Swift from 'Swift';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';

/**
 * The options your app uses when checking access status.
 */
export class VSCheckAccessOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A Boolean that indicates whether your app can prompt the user to grant access.
     */
    static prompt: VideoSubscriberAccount.VSCheckAccessOption
}