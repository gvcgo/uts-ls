import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A Smart Card PIN authentication operation.
 */
export class TKTokenSmartCardPINAuthOperation extends CryptoTokenKit.TKTokenAuthOperation{
    /**
     * The PIN format.
     */
    pinFormat: CryptoTokenKit.TKSmartCardPINFormat
    /**
     * The template into which the PIN is filled in. 
 by default.
     */
    apduTemplate: Foundation.Data
    /**
     * The offset, in bytes, within the APDU template to mark the location for filling in the PIN.
     */
    pinByteOffset: Swift.Int
    /**
     * A Smart Card to which the formatted APDU is sent in order to authenticate.
     */
    smartCard: CryptoTokenKit.TKSmartCard
    /**
     * The PIN value resulting from performing the operation.
     */
    pin: Swift.String
    constructor();
}