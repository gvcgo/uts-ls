import * as Swift from 'Swift';

/**
 * The output of a Secure Hashing Algorithm 2 (SHA-2) hash with a 512-bit digest.
 */
export class SHA512Digest{
    /**
     * The number of bytes in the SHA512 digest.
     */
    static byteCount: Swift.Int
    /**
     * @paramLabel _
     */
    withUnsafeBytes<R>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> R): R;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * Hashes the essential components of the digest by feeding them into the
 
given hash function.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}