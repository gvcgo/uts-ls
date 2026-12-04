import * as ObjectiveC from 'ObjectiveC';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A collection of information for a subscriber’s account.
 */
export class VSAccountMetadata extends ObjectiveC.NSObject{
    /**
     * The unique identifier of the account provider.
     */
    accountProviderIdentifier: Swift.String
    /**
     * The date when the user’s current authentication session expires.
     */
    authenticationExpirationDate: Foundation.Date
    /**
     * Data you use to verify that the response came from the account provider.
     */
    verificationData: Foundation.Data
    /**
     * The SAML response from the account provider.
     */
    samlAttributeQueryResponse: Swift.String
    /**
     * The response from the account provider.
     */
    accountProviderResponse: VideoSubscriberAccount.VSAccountProviderResponse
    constructor();
}