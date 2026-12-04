import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Accounts from 'Accounts';

/**
 * An 
 object encapsulates the information needed to authenticate a user.
 */
export class ACAccountCredential extends ObjectiveC.NSObject{
    /**
     * Initializes an account credential using OAuth 2.
     * @paramLabel oAuthToken
     * @paramLabel tokenSecret
     */
    constructor(oAuthToken: Swift.String, tokenSecret: Swift.String);
    /**
     * Initializes an account credential using OAuth 2.
     * @paramLabel oAuth2Token
     * @paramLabel refreshToken
     * @paramLabel expiryDate
     */
    constructor(oAuth2Token: Swift.String, refreshToken: Swift.String, expiryDate: Foundation.Date);
    /**
     * The token used for the credential.
     */
    oauthToken: Swift.String
    /**
     * Initializes an account credential using OAuth 2.
     */
    constructor();
}