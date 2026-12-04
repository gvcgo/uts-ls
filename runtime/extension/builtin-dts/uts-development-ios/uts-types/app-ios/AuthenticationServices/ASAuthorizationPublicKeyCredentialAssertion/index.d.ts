import * as Foundation from 'Foundation';

/**
 * An interface for establishing a public key-based assertion.
 */
export interface ASAuthorizationPublicKeyCredentialAssertion<ASAuthorizationPublicKeyCredentialAssertion> extends ASPublicKeyCredential, ASAuthorizationCredential, NSSecureCoding, NSCoding, NSCopying, NSObjectProtocol{
    /**
     * A byte sequence that contains additional information about the credential.
     */
    rawAuthenticatorData: Foundation.Data
    /**
     * A user identifier for the assertion.
     */
    userID: Foundation.Data
    /**
     * The signature for the assertion.
     */
    signature: Foundation.Data
}