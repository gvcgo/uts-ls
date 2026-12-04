import * as Foundation from 'Foundation';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * The interface that a smart card token driver delegate implements to respond to token creation events.
 */
export interface TKSmartCardTokenDriverDelegate<TKSmartCardTokenDriverDelegate> extends TKTokenDriverDelegate, NSObjectProtocol{
    /**
     * Tells the delegate that a new Smart Card is detected.
     * @paramLabel _
     * @paramLabel createTokenFor
     * @paramLabel aid
     */
    tokenDriver<TKSmartCardTokenDriverDelegate>(param1: CryptoTokenKit.TKSmartCardTokenDriver, createTokenFor: CryptoTokenKit.TKSmartCard, aid: Foundation.Data): CryptoTokenKit.TKSmartCardToken;
}