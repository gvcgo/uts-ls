import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A representation of the state of the keychain for a particular token.
 */
export class TKTokenKeychainContents extends ObjectiveC.NSObject{
    /**
     * Fills the keychain with the specified items.
     * @paramLabel with
     */
    fill(_with: CryptoTokenKit.TKTokenKeychainItem[]): void;
    /**
     * Returns all items for token in the keychain.
     */
    items: CryptoTokenKit.TKTokenKeychainItem[]
    /**
     * Returns the key for a specified object identifier.
     * @paramLabel forObjectID
     */
    key(forObjectID: any): CryptoTokenKit.TKTokenKeychainKey;
    /**
     * Returns the key for a specified object identifier.
     * @paramLabel forObjectID
     */
    certificate(forObjectID: any): CryptoTokenKit.TKTokenKeychainCertificate;
}