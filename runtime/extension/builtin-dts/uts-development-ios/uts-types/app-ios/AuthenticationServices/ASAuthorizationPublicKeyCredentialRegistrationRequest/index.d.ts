import * as AuthenticationServices from 'AuthenticationServices';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An interface that defines properties for a credential registration request.
 */
export interface ASAuthorizationPublicKeyCredentialRegistrationRequest<ASAuthorizationPublicKeyCredentialRegistrationRequest> extends NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * The domain name of the website for the credential.
     */
    relyingPartyIdentifier: Swift.String
    /**
     * Data that the relying party associates with the credential.
     */
    userID: Foundation.Data
    /**
     * A user-visible name that identifies a credential.
     */
    name: Swift.String
    /**
     * A user-visible name for the credential, such as the account’s user name.
     */
    displayName: Swift.String
    /**
     * Arbitrary data that the client signs as proof of a valid registration or attestation.
     */
    challenge: Foundation.Data
    /**
     * A preference for whether the authenticator attempts to verify the user at the time of sign-in.
     */
    userVerificationPreference: AuthenticationServices.ASAuthorizationPublicKeyCredentialUserVerificationPreference
    /**
     * The type of attestation you’re requesting.
     */
    attestationPreference: AuthenticationServices.ASAuthorizationPublicKeyCredentialAttestationKind
}