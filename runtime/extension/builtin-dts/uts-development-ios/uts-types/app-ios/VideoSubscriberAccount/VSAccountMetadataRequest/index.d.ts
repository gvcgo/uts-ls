import * as ObjectiveC from 'ObjectiveC';
import * as VideoSubscriberAccount from 'VideoSubscriberAccount';
import * as Swift from 'Swift';

/**
 * An object that specifies what subscriber account information your app retrieves.
 */
export class VSAccountMetadataRequest extends ObjectiveC.NSObject{
    /**
     * The channel identifier for the request.
     */
    channelIdentifier: Swift.String
    /**
     * A list of identifiers for TV providers that your app supports.
     */
    supportedAccountProviderIdentifiers: Swift.String[]
    /**
     * The providers your app lists prominently during authentication.
     */
    featuredAccountProviderIdentifiers: Swift.String[]
    /**
     * A token that your app sends to an account provider to identify itself.
     */
    verificationToken: Swift.String
    /**
     * A Boolean value that indicates whether your app requests the identifier of the account provider.
     */
    includeAccountProviderIdentifier: Swift.Bool
    /**
     * A Boolean value that indicates whether your app requests the expiration date of the user’s current authentication session.
     */
    includeAuthenticationExpirationDate: Swift.Bool
    /**
     * A short, user-presentable name for the video that the user wants to play.
     */
    localizedVideoTitle: Swift.String
    /**
     * A Boolean value that indicates whether your app can prompt the user to authenticate to complete the request.
     */
    isInterruptionAllowed: Swift.Bool
    /**
     * A Boolean value that indicates whether the app ignores cached credentials.
     */
    forceAuthentication: Swift.Bool
    /**
     * The SAML attributes that your app sends to the account provider.
     */
    attributeNames: Swift.String[]
    /**
     * A collection of authentication schemes your app supports for this request.
     */
    supportedAuthenticationSchemes: VideoSubscriberAccount.VSAccountProviderAuthenticationScheme[]
    /**
     * An authentication session token that your app sends to the account provider.
     */
    accountProviderAuthenticationToken: Swift.String
    applicationAccountProviders: VideoSubscriberAccount.VSAccountApplicationProvider[]
    constructor();
}