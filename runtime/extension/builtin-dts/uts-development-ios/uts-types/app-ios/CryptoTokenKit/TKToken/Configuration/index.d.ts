import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace TKToken{
    /**
     * A token’s configuration.
     */
    export class Configuration extends ObjectiveC.NSObject{
        /**
         * The unique, persistent identifier of this token that the token implementation creates.
         */
        instanceID: Swift.String
        /**
         * Additional configuration information for the token instance.
         */
        configurationData: Foundation.Data
        /**
         * The keychain items associated with this token.
         */
        keychainItems: CryptoTokenKit.TKTokenKeychainItem[]
        /**
         * Returns a key from the keychain with the object identifier you specify.
         * @paramLabel for
         */
        key(_for: any): CryptoTokenKit.TKTokenKeychainKey;
        /**
         * Returns a certificate from the keychain with the object identifier you specify.
         * @paramLabel for
         */
        certificate(_for: any): CryptoTokenKit.TKTokenKeychainCertificate;
    }
}