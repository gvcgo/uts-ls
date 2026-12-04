import * as Swift from 'Swift';
import * as Security from 'Security';

/**
 * The types of padding to use when you create or verify a digital signature. 
 */
export class SecPadding{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * PKCS1 padding.
     */
    static PKCS1: Security.SecPadding
    static OAEP: Security.SecPadding
    static sigRaw: Security.SecPadding
    /**
     * Data to be signed is an MD2 hash. 
     */
    static PKCS1MD2: Security.SecPadding
    /**
     * Data to be signed is an MD5 hash.
     */
    static PKCS1MD5: Security.SecPadding
    /**
     * Data to be signed is a SHA1 hash. 
     */
    static PKCS1SHA1: Security.SecPadding
    /**
     * Data to be signed is a SHA224 hash.
     */
    static PKCS1SHA224: Security.SecPadding
    /**
     * Data to be signed is a SHA256 hash.
     */
    static PKCS1SHA256: Security.SecPadding
    /**
     * Data to be signed is a SHA384 hash.
     */
    static PKCS1SHA384: Security.SecPadding
    /**
     * Data to be signed is a SHA512 hash.
     */
    static PKCS1SHA512: Security.SecPadding
}