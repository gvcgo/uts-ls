import * as Foundation from 'Foundation';

/**
 * An interface that defines the properties of the public key.
 */
export interface ASPublicKeyCredential<ASPublicKeyCredential> extends ASAuthorizationCredential, NSSecureCoding, NSCoding, NSCopying, NSObjectProtocol{
    /**
     * Raw data that contains a JSON-compatible encoding of the client data.
     */
    rawClientDataJSON: Foundation.Data
    /**
     * An identifier that the authenticator generates during registration to uniquely identify a specific credential.
     */
    credentialID: Foundation.Data
}