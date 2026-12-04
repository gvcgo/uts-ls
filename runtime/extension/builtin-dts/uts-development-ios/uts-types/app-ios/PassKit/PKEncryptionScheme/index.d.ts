import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Encryption schemes.
 */
export class PKEncryptionScheme{
    /**
     * Initialize an encryption scheme using a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The elliptic curve cryptography (ECC) scheme. 
     */
    static ECC_V2: PassKit.PKEncryptionScheme
    /**
     * The RSA v2 scheme.
     */
    static RSA_V2: PassKit.PKEncryptionScheme
}