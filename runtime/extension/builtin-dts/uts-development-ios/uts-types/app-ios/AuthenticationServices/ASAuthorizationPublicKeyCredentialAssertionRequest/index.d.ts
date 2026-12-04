import * as AuthenticationServices from 'AuthenticationServices';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An interface for requesting a public key-based credential assertion.
 */
export interface ASAuthorizationPublicKeyCredentialAssertionRequest<ASAuthorizationPublicKeyCredentialAssertionRequest> extends NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * The challenge to sign.
     */
    challenge: Foundation.Data
    /**
     * The domain name of the website for the credential.
     */
    relyingPartyIdentifier: Swift.String
    /**
     * A list of allowed credential descriptors the user attempts to sign in with.
     */
    allowedCredentials: AuthenticationServices.ASAuthorizationPublicKeyCredentialDescriptor[]
    /**
     * A preference that indicates whether the authenticator attempts to verify the user at the time of sign-in.
     */
    userVerificationPreference: AuthenticationServices.ASAuthorizationPublicKeyCredentialUserVerificationPreference
}