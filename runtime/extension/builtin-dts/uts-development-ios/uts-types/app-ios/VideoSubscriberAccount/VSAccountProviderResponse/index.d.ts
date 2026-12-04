import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';

/**
 * An object that contains the response from the account provider.
 */
export class VSAccountProviderResponse extends ObjectiveC.NSObject{
    /**
     * The authentication scheme type of the response.
     */
    authenticationScheme: VideoSubscriberAccount.VSAccountProviderAuthenticationScheme
    /**
     * The status code for the response.
     */
    status: Swift.String
    /**
     * The raw response from the provider.
     */
    body: Swift.String
    constructor();
}