import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * Options that music requests pass into token provider methods to fetch
 
a required token for accessing Apple Music API.
 */
export class MusicTokenRequestOptions{
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    /**
     * The corresponding value of the raw type.
     */
    rawValue: Swift.Int
    /**
     * An option that indicates the token provider needs to discard
 
any cached token and generate a new token.
     */
    static ignoreCache: MusicKit.MusicTokenRequestOptions
}