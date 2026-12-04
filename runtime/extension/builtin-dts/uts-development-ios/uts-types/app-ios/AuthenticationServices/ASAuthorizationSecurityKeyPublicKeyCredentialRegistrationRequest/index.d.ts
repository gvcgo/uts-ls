import * as ObjectiveC from 'ObjectiveC';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * The object for registering a new security key credential.
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialRegistrationRequest extends AuthenticationServices.ASAuthorizationRequest{
    /**
     * An array of parameters for the credential.
     */
    credentialParameters: AuthenticationServices.ASAuthorizationPublicKeyCredentialParameters[]
    /**
     * An array of excluded parameters for the credential.
     */
    excludedCredentials: AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor[]
    /**
     * The preference that indicates where the resident key resides.
     */
    residentKeyPreference: AuthenticationServices.ASAuthorizationPublicKeyCredentialResidentKeyPreference
}