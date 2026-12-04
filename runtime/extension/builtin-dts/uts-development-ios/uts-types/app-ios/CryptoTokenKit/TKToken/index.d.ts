export * from "./Configuration"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A representation of a hardware-based cryptographic token.
 */
export class TKToken extends ObjectiveC.NSObject{
    /**
     * Initializes a token with the driver you specify.
     * @paramLabel tokenDriver
     * @paramLabel instanceID
     */
    constructor(tokenDriver: CryptoTokenKit.TKTokenDriver, instanceID: Swift.String);
    /**
     * The token driver.
     */
    tokenDriver: CryptoTokenKit.TKTokenDriver
    /**
     * The token delegate.
     */
    delegate: CryptoTokenKit.TKTokenDelegate
    /**
     * The current configuration for a token.
     */
    configuration: CryptoTokenKit.TKToken.Configuration
    /**
     * The contents of the keychain for this token.
     */
    keychainContents: CryptoTokenKit.TKTokenKeychainContents
}