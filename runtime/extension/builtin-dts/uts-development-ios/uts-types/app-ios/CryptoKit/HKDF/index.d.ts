import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CryptoKit from 'CryptoKit';

/**
 * A standards-based implementation of an HMAC-based Key Derivation Function
 
(HKDF).
 */
export class HKDF<H>{
    /**
     * Derives a symmetric encryption key from a main key or passcode using HKDF key
 
derivation.
     * @paramLabel inputKeyMaterial
     * @paramLabel salt
     * @paramLabel info
     * @paramLabel outputByteCount
     */
    static deriveKey<H, Salt, Info>(inputKeyMaterial: CryptoKit.SymmetricKey, salt: Salt, info: Info, outputByteCount: Swift.Int): CryptoKit.SymmetricKey;
    /**
     * Derives a symmetric encryption key from a main key or passcode using HKDF key
 
derivation.
     * @paramLabel inputKeyMaterial
     * @paramLabel info
     * @paramLabel outputByteCount
     */
    static deriveKey<H, Info>(inputKeyMaterial: CryptoKit.SymmetricKey, info: Info, outputByteCount: Swift.Int): CryptoKit.SymmetricKey;
    /**
     * Derives a symmetric encryption key from a main key or passcode using HKDF key
 
derivation.
     * @paramLabel inputKeyMaterial
     * @paramLabel salt
     * @paramLabel outputByteCount
     */
    static deriveKey<H, Salt>(inputKeyMaterial: CryptoKit.SymmetricKey, salt: Salt, outputByteCount: Swift.Int): CryptoKit.SymmetricKey;
    /**
     * Derives a symmetric encryption key from a main key or passcode using HKDF key
 
derivation.
     * @paramLabel inputKeyMaterial
     * @paramLabel outputByteCount
     */
    static deriveKey<H>(inputKeyMaterial: CryptoKit.SymmetricKey, outputByteCount: Swift.Int): CryptoKit.SymmetricKey;
    /**
     * @paramLabel inputKeyMaterial
     * @paramLabel salt
     */
    static extract<H, Salt>(inputKeyMaterial: CryptoKit.SymmetricKey, salt: Salt): CryptoKit.HashedAuthenticationCode<H>;
    /**
     * @paramLabel pseudoRandomKey
     * @paramLabel info
     * @paramLabel outputByteCount
     */
    static expand<H, PRK, Info>(pseudoRandomKey: PRK, info: Info, outputByteCount: Swift.Int): CryptoKit.SymmetricKey;
}