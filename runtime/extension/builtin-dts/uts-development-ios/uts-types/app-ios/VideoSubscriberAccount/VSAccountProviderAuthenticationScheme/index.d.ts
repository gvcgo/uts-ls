import * as Swift from 'Swift';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';

/**
 * Authentication schemes for account provider requests and responses.
 */
export class VSAccountProviderAuthenticationScheme{
    /**
     * Creates a new authentication scheme with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a new authentication scheme with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Represents a SAML authentication scheme.
     */
    static saml: VideoSubscriberAccount.VSAccountProviderAuthenticationScheme
    /**
     * Represents any authentication scheme.
     */
    static api: VideoSubscriberAccount.VSAccountProviderAuthenticationScheme
}