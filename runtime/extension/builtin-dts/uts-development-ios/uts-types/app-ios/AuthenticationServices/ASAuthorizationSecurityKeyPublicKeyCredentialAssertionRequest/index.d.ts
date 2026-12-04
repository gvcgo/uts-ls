import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A class that defines the assertion request type for security key credentials.
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialAssertionRequest extends AuthenticationServices.ASAuthorizationRequest{
    /**
     * An array of allowed credentials.
     */
    allowedCredentials: AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor[]
}