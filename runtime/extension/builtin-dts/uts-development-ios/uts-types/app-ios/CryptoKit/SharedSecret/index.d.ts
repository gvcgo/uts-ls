import * as Foundation from 'Foundation';
import * as CryptoKit from 'CryptoKit';
import * as Swift from 'Swift';

/**
 * A key agreement result from which you can derive a symmetric cryptographic key.
 */
export class SharedSecret{
    /**
     * @paramLabel _
     */
    withUnsafeBytes<R>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> R): R;
    /**
     * @paramLabel using
     * @paramLabel sharedInfo
     * @paramLabel outputByteCount
     */
    x963DerivedSymmetricKey<H, SI>(using: H, sharedInfo: SI, outputByteCount: Swift.Int): CryptoKit.SymmetricKey;
    /**
     * @paramLabel using
     * @paramLabel salt
     * @paramLabel sharedInfo
     * @paramLabel outputByteCount
     */
    hkdfDerivedSymmetricKey<H, Salt, SI>(using: H, salt: Salt, sharedInfo: SI, outputByteCount: Swift.Int): CryptoKit.SymmetricKey;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
}