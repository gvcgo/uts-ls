import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Information about an error condition including a domain, a domain-specific error code, and application-specific information.
 */
export class NSError extends ObjectiveC.NSObject{
    /**
     * Returns an 
 object initialized for a given domain and code with a given 
 dictionary. 
     * @paramLabel domain
     * @paramLabel code
     * @paramLabel userInfo
     */
    constructor(domain: Swift.String, code: Swift.Int, userInfo: );
    /**
     * A string containing the error domain.
     */
    domain: Swift.String
    /**
     * The error code.
     */
    code: Swift.Int
    /**
     * The user info dictionary. 
     */
    userInfo: 
    /**
     * A string containing the localized description of the error.
     */
    localizedDescription: Swift.String
    /**
     * A string containing the localized explanation of the reason for the error.
     */
    localizedFailureReason: Swift.String
    /**
     * A string containing the localized recovery suggestion for the error.
     */
    localizedRecoverySuggestion: Swift.String
    /**
     * An array containing the localized titles of buttons appropriate for displaying in an alert panel.
     */
    localizedRecoveryOptions: Swift.String[]
    /**
     * The object in the user info dictionary corresponding to the 
 key.
     */
    recoveryAttempter: any
    /**
     * A string to display in response to an alert panel help anchor button being pressed.
     */
    helpAnchor: Swift.String
    underlyingErrors: Error[]
    /**
     * Specifies a block to call when the corresponding property is not present in the user info dictionary.
     * @paramLabel forDomain
     * @paramLabel provider
     */
    static setUserInfoValueProvider(forDomain: Swift.String, provider: (param0: [Error, Swift.String])=> any): void;
    /**
     * Returns any user info provider specified for a given error domain.
     * @paramLabel forDomain
     */
    static userInfoValueProvider(forDomain: Swift.String): (param0: [Error, Swift.String])=> any;
    /**
     * Returns an 
 object initialized for a given domain and code with a given 
 dictionary. 
     */
    constructor();
}