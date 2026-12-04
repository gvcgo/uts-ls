import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A mechanism for providing public key credential requests to an app or service with iCloud Keychain.
 */
export class ASAuthorizationPlatformPublicKeyCredentialProvider extends ObjectiveC.NSObject{
    /**
     * Creates the object with a relying party identifier.
     * @paramLabel relyingPartyIdentifier
     */
    constructor(relyingPartyIdentifier: Swift.String);
    /**
     * Creates an assertion request with a challenge, name, and user ID.
     * @paramLabel challenge
     * @paramLabel name
     * @paramLabel userID
     */
    createCredentialRegistrationRequest(challenge: Foundation.Data, name: Swift.String, userID: Foundation.Data): AuthenticationServices.ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest;
    /**
     * Creates an assertion request with a challenge.
     * @paramLabel challenge
     */
    createCredentialAssertionRequest(challenge: Foundation.Data): AuthenticationServices.ASAuthorizationPlatformPublicKeyCredentialAssertionRequest;
    /**
     * The domain name of the service to register or authorize against.
     */
    relyingPartyIdentifier: Swift.String
}