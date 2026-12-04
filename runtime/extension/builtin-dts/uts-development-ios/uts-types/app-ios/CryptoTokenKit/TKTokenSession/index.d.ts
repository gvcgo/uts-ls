import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A token session that manages the authentication state of a token.
 */
export class TKTokenSession extends ObjectiveC.NSObject{
    /**
     * Initializes a token session with the specified token.
     * @paramLabel token
     */
    constructor(token: CryptoTokenKit.TKToken);
    /**
     * The token to which the session is bound.
     */
    token: CryptoTokenKit.TKToken
    /**
     * The token session delegate.
     */
    delegate: CryptoTokenKit.TKTokenSessionDelegate
}