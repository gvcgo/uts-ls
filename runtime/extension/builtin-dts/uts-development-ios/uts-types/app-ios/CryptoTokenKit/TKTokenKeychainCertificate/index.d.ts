import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Security from 'Security';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A token’s certificate as stored in the keychain.
 */
export class TKTokenKeychainCertificate extends CryptoTokenKit.TKTokenKeychainItem{
    /**
     * Initializes a token keychain certificate with data from the specified certificate reference and a given object ID.
     * @paramLabel certificate
     * @paramLabel objectID
     */
    constructor(certificate: Security.SecCertificate, objectID: any);
    /**
     * Returns a DER-encoded representation of an X.509 certificate.
     */
    data: Foundation.Data
}