import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A challenge from a server requiring authentication from the client.
 */
export class URLAuthenticationChallenge extends ObjectiveC.NSObject{
    /**
     * Initializes an authentication challenge from parameters you provide.
     * @paramLabel protectionSpace
     * @paramLabel proposedCredential
     * @paramLabel previousFailureCount
     * @paramLabel failureResponse
     * @paramLabel error
     * @paramLabel sender
     */
    constructor(protectionSpace: Foundation.URLProtectionSpace, proposedCredential: Foundation.URLCredential, previousFailureCount: Swift.Int, failureResponse: Foundation.URLResponse, error: Error, sender: Foundation.URLAuthenticationChallengeSender);
    /**
     * Initializes an authentication challenge from parameters you provide.
     * @paramLabel authenticationChallenge
     * @paramLabel sender
     */
    constructor(authenticationChallenge: Foundation.URLAuthenticationChallenge, sender: Foundation.URLAuthenticationChallengeSender);
    /**
     * The receiver’s protection space.
     */
    protectionSpace: Foundation.URLProtectionSpace
    /**
     * The proposed credential for this challenge.
     */
    proposedCredential: Foundation.URLCredential
    /**
     * The receiver’s count of failed authentication attempts.
     */
    previousFailureCount: Swift.Int
    /**
     * The URL response object representing the last authentication failure.
     */
    failureResponse: Foundation.URLResponse
    /**
     * The error object representing the last authentication failure.
     */
    error: Error
    /**
     * The sender of the challenge.
     */
    sender: Foundation.URLAuthenticationChallengeSender
    /**
     * Initializes an authentication challenge from parameters you provide.
     */
    constructor();
}