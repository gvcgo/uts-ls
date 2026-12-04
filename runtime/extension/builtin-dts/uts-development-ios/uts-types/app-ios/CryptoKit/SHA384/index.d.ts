import * as CryptoKit from 'CryptoKit';
import * as Swift from 'Swift';

/**
 * An implementation of Secure Hashing Algorithm 2 (SHA-2) hashing with a 384-bit
 
digest.
 */
export class SHA384{
    /**
     * The number of bytes that represents the hash function’s internal state.
     */
    static blockByteCount: Swift.Int
    /**
     * The number of bytes in a SHA384 digest.
     */
    static byteCount: Swift.Int
    /**
     * Creates a SHA384 hash function.
     */
    constructor();
    /**
     * Incrementally updates the hash function with the contents of the buffer.
     * @paramLabel bufferPointer
     */
    update(bufferPointer: Swift.UnsafeRawBufferPointer): void;
    /**
     * Finalizes the hash function and returns the computed digest.
     */
    finalize(): CryptoKit.SHA384Digest;
}