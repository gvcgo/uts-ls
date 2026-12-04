import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A token session that is based on a smart card token.
 */
export class TKSmartCardTokenSession extends CryptoTokenKit.TKTokenSession{
    /**
     * The smart card for the active exclusive session and selected application.
     */
    smartCard: CryptoTokenKit.TKSmartCard
    /**
     * @paramLabel token
     */
    constructor(token: CryptoTokenKit.TKToken);
}