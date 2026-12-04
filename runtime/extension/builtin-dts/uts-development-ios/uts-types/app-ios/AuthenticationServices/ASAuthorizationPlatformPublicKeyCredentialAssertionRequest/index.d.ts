import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * The concrete assertion request type for platform credentials.
 */
export class ASAuthorizationPlatformPublicKeyCredentialAssertionRequest extends AuthenticationServices.ASAuthorizationRequest{
    /**
     * The array of allowed credentials.
     */
    allowedCredentials: AuthenticationServices.ASAuthorizationPlatformPublicKeyCredentialDescriptor[]
}