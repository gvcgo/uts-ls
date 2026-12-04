import * as Foundation from 'Foundation';
import * as Self from 'Self';
import * as CryptoKit from 'CryptoKit';
import * as Swift from 'Swift';

export interface HashFunction<Self.Digest>{
    /**
     * The number of bytes that represents the hash function’s internal state.
     */
    /**
     * Creates a hash function.
     */
    constructor<HashFunction>();
    /**
     * Incrementally updates the hash function with the contents of the buffer.
     * @paramLabel bufferPointer
     */
    update<HashFunction>(bufferPointer: Swift.UnsafeRawBufferPointer): void;
    /**
     * Finalizes the hash function and returns the computed digest.
     */
    finalize<HashFunction>(): Self.Digest;
    /**
     * @paramLabel data
     */
    /**
     * Incrementally updates the hash function with the contents of the buffer.
     * @paramLabel data
     */
    update<HashFunction, D>(data: D): void;
}

export namespace HashFunction{
    export var blockByteCount: Swift.Int
    export function hash<HashFunction, D>(data: D): Self.Digest;
}