import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An object that holds the credential.
 */
export class ASAuthorizationPlatformPublicKeyCredentialDescriptor extends ObjectiveC.NSObject{
    /**
     * Creates the descriptor with a credential.
     * @paramLabel credentialID
     */
    constructor(credentialID: Foundation.Data);
}