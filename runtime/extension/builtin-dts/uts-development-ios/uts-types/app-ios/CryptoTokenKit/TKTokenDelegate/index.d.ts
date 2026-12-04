import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * The interface that a token delegate implements to respond to session creation events.
 */
export interface TKTokenDelegate<TKTokenDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate to create a session for the specified token.
     * @paramLabel _
     */
    createSession<TKTokenDelegate>(param1: CryptoTokenKit.TKToken): CryptoTokenKit.TKTokenSession;
    /**
     * Tells the delegate to terminate the specified token session.
     * @paramLabel _
     * @paramLabel terminateSession
     */
    token<TKTokenDelegate>(param1: CryptoTokenKit.TKToken, terminateSession: CryptoTokenKit.TKTokenSession): void;
}