import * as Foundation from 'Foundation';
import * as CryptoKit from 'CryptoKit';
import * as Swift from 'Swift';

/**
 * A hash-based message authentication algorithm.
 */
export class HMAC<H>{
    /**
     * Returns a Boolean value indicating whether the given message authentication
 
code is valid for a block of data stored in a buffer.
     * @paramLabel _
     * @paramLabel authenticating
     * @paramLabel using
     */
    static isValidAuthenticationCode<H>(param1: CryptoKit.HashedAuthenticationCode<H>, authenticating: Swift.UnsafeRawBufferPointer, using: CryptoKit.SymmetricKey): Swift.Bool;
    /**
     * Creates a message authentication code generator.
     * @paramLabel key
     */
    constructor<H>(key: CryptoKit.SymmetricKey);
    /**
     * @paramLabel for
     * @paramLabel using
     */
    static authenticationCode<H, D>(_for: D, using: CryptoKit.SymmetricKey): CryptoKit.HashedAuthenticationCode<H>;
    /**
     * Returns a Boolean value indicating whether the given message authentication
 
code is valid for a block of data stored in a buffer.
     * @paramLabel _
     * @paramLabel authenticating
     * @paramLabel using
     */
    static isValidAuthenticationCode<H, D>(param1: CryptoKit.HashedAuthenticationCode<H>, authenticating: D, using: CryptoKit.SymmetricKey): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the given message authentication
 
code is valid for a block of data stored in a buffer.
     * @paramLabel _
     * @paramLabel authenticating
     * @paramLabel using
     */
    static isValidAuthenticationCode<H, C, D>(param1: C, authenticating: D, using: CryptoKit.SymmetricKey): Swift.Bool;
    /**
     * @paramLabel data
     */
    update<H, D>(data: D): void;
    /**
     * Finalizes the message authentication computation and returns the computed code.
     */
    finalize<H>(): CryptoKit.HashedAuthenticationCode<H>;
}