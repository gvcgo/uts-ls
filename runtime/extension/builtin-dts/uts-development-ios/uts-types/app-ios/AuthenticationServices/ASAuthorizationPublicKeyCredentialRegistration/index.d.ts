import * as Foundation from 'Foundation';

/**
 * An interface that credential registration requests adhere to.
 */
export interface ASAuthorizationPublicKeyCredentialRegistration<ASAuthorizationPublicKeyCredentialRegistration> extends ASPublicKeyCredential, ASAuthorizationCredential, NSSecureCoding, NSCoding, NSCopying, NSObjectProtocol{
    /**
     * A data object that contains the returned attestation.
     */
    rawAttestationObject: Foundation.Data
}