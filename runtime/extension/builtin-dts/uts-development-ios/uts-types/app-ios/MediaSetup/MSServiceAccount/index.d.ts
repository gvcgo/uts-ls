import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MediaSetup from 'MediaSetup';

/**
 * Account details for accessing a streaming media service.
 */
export class MSServiceAccount extends ObjectiveC.NSObject{
    /**
     * Creates a new account.
     * @paramLabel serviceName
     * @paramLabel accountName
     */
    constructor(serviceName: Swift.String, accountName: Swift.String);
    /**
     * The localized name of the streaming media service. 
     */
    serviceName: Swift.String
    /**
     * The user’s display name, email address, or other identifier in a streaming media service. 
     */
    accountName: Swift.String
    /**
     * A user identifier for the token request.
     */
    clientID: Swift.String
    /**
     * A string that authenticates the user’s setup request.
     */
    clientSecret: Swift.String
    /**
     * The path to access the configuration endpoint of your streaming media service for HomePod. 
     */
    configurationURL: Foundation.URL
    /**
     * A URL the system can access to request an OAuth token for the user’s HomePod speakers.
     */
    authorizationTokenURL: Foundation.URL
    /**
     * A list of permissions for the token request.
     */
    authorizationScope: Swift.String
}