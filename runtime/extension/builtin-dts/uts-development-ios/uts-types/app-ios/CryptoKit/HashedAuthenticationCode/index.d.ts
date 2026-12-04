import * as CryptoKit from 'CryptoKit';
import * as Swift from 'Swift';

/**
 * A hash-based message authentication code.
 */
export class HashedAuthenticationCode<H>{
    /**
     * The number of bytes in the message authentication code.
     */
    byteCount: Swift.Int
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * @paramLabel _
     */
    withUnsafeBytes<H, R>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> R): R;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<H>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}