import * as Foundation from 'Foundation';

/**
 * An interface that defines the credential identifier.
 */
export interface ASAuthorizationPublicKeyCredentialDescriptor<ASAuthorizationPublicKeyCredentialDescriptor> extends NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * An identifier the authenticator generates during registration to uniquely identify a specific credential.
     */
    credentialID: Foundation.Data
}