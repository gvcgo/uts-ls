import * as Foundation from 'Foundation';
import * as CryptoKit from 'CryptoKit';
import * as Swift from 'Swift';

/**
 * A symmetric cryptographic key.
 */
export class SymmetricKey{
    /**
     * @paramLabel _
     */
    withUnsafeBytes<R>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> R): R;
    /**
     * Generates a new random key of the given size.
     * @paramLabel data
     */
    constructor<D>(data: D);
    /**
     * Generates a new random key of the given size.
     * @paramLabel size
     */
    constructor(size: CryptoKit.SymmetricKeySize);
    /**
     * The number of bits in the key.
     */
    bitCount: Swift.Int
}