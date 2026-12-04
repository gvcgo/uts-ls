import * as CryptoKit from 'CryptoKit';
import * as Swift from 'Swift';

/**
 * The sizes that a symmetric cryptographic key can take.
 */
export class SymmetricKeySize{
    /**
     * The number of bits in the key.
     */
    bitCount: Swift.Int
    /**
     * A size of 128 bits.
     */
    static bits128: CryptoKit.SymmetricKeySize
    /**
     * A size of 192 bits.
     */
    static bits192: CryptoKit.SymmetricKeySize
    /**
     * A size of 256 bits.
     */
    static bits256: CryptoKit.SymmetricKeySize
    /**
     * Creates a new key size of the given length.
     * @paramLabel bitCount
     */
    constructor(bitCount: Swift.Int);
}