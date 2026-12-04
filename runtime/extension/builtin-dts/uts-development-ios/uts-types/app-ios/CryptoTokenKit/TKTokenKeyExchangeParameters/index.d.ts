import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * Parameters used to perform specific key exchange operations.
 */
export class TKTokenKeyExchangeParameters extends ObjectiveC.NSObject{
    /**
     * Returns the requested output size, in bytes, of key exchange result.
     */
    requestedSize: Swift.Int
    /**
     * Returns shared information typically used during the key derivation (KDF) step of a key exchange algorithm.
     */
    sharedInfo: Foundation.Data
    constructor();
}