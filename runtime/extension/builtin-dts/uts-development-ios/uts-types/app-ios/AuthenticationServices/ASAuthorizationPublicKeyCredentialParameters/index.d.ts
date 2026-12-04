import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An object that provides required parameters for the credential during registration.
 */
export class ASAuthorizationPublicKeyCredentialParameters extends ObjectiveC.NSObject{
    /**
     * Creates the object with an algorithm.
     * @paramLabel algorithm
     */
    constructor(algorithm: AuthenticationServices.ASCOSEAlgorithmIdentifier);
    /**
     * The algorithm to use for negitation between the authenticator and the relying party.
     */
    algorithm: AuthenticationServices.ASCOSEAlgorithmIdentifier
}