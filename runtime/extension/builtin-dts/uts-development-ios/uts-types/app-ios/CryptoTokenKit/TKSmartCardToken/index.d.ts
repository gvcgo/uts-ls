import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A representation of a smart card based cryptographic token.
 */
export class TKSmartCardToken extends CryptoTokenKit.TKToken{
    /**
     * Initializes a smart card token with the specified smart card, application identifier, and token driver.
     * @paramLabel smartCard
     * @paramLabel aid
     * @paramLabel instanceID
     * @paramLabel tokenDriver
     */
    constructor(smartCard: CryptoTokenKit.TKSmartCard, aid: Foundation.Data, instanceID: Swift.String, tokenDriver: CryptoTokenKit.TKSmartCardTokenDriver);
    /**
     * The ISO 7816-4 application identifiers of the Smart Card.
     */
    aid: Foundation.Data
}