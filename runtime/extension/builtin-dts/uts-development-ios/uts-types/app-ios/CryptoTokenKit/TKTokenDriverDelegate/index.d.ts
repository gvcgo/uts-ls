import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * The interface that a token driver delegate implements to respond to token creation events.
 */
export interface TKTokenDriverDelegate<TKTokenDriverDelegate> extends NSObjectProtocol{
    /**
     * Creates a new token for the configuration you specify.
     * @paramLabel _
     * @paramLabel tokenFor
     */
    tokenDriver<TKTokenDriverDelegate>(param1: CryptoTokenKit.TKTokenDriver, tokenFor: CryptoTokenKit.TKToken.Configuration): CryptoTokenKit.TKToken;
    /**
     * Creates a new token for the configuration you specify.
     * @paramLabel _
     * @paramLabel terminateToken
     */
    tokenDriver<TKTokenDriverDelegate>(param1: CryptoTokenKit.TKTokenDriver, terminateToken: CryptoTokenKit.TKToken): void;
}