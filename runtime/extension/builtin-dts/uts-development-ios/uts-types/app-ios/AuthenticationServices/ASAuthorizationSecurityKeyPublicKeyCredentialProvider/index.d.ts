import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A mechanism for providing public key credential requests to an app or service with a physical security key. 
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialProvider extends ObjectiveC.NSObject{
    /**
     * Creates the object with a relying party identifier.
     * @paramLabel relyingPartyIdentifier
     */
    constructor(relyingPartyIdentifier: Swift.String);
    /**
     * Creates an assertion request with a challenge, display name, and user ID.
     * @paramLabel challenge
     * @paramLabel displayName
     * @paramLabel name
     * @paramLabel userID
     */
    createCredentialRegistrationRequest(challenge: Foundation.Data, displayName: Swift.String, name: Swift.String, userID: Foundation.Data): AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialRegistrationRequest;
    /**
     * Creates an assertion request with a challenge.
     * @paramLabel challenge
     */
    createCredentialAssertionRequest(challenge: Foundation.Data): AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialAssertionRequest;
    /**
     * The domain name of the service to authorize against.
     */
    relyingPartyIdentifier: Swift.String
}