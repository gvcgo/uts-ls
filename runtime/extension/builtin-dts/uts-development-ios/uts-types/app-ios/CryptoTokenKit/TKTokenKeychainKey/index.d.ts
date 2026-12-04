import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Security from 'Security';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A token's key as stored in the keychain.
 */
export class TKTokenKeychainKey extends CryptoTokenKit.TKTokenKeychainItem{
    /**
     * Initializes a token keychain key with data from the specified certificate reference and a given object ID.
     * @paramLabel certificate
     * @paramLabel objectID
     */
    constructor(certificate: Security.SecCertificate, objectID: any);
    /**
     * The type of the key. Currently, only 
 and 
 are supported values.
     */
    keyType: Swift.String
    /**
     * The private tag data.
     */
    applicationTag: Foundation.Data
    keySizeInBits: Swift.Int
    /**
     * The public key data.
     */
    publicKeyData: Foundation.Data
    /**
     * The SHA1 hash of the raw public key.
     */
    publicKeyHash: Foundation.Data
    /**
     * Whether the key can be used to decrypt data.
     */
    canDecrypt: Swift.Bool
    /**
     * Whether the key can be used to sign data.
     */
    canSign: Swift.Bool
    /**
     * Whether the key can be used to perform Diffie-Hellman style cryptographic key exchange.
     */
    canPerformKeyExchange: Swift.Bool
    /**
     * Whether the key can be used for system login.
     */
    isSuitableForLogin: Swift.Bool
}