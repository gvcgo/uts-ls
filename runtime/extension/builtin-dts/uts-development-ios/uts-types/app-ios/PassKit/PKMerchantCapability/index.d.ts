import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Capabilities for processing payment.
 */
export class PKMerchantCapability{
    /**
     * Creates a merchant capability based on the provided raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Support for the 3-D Secure protocol.
     */
    static capability3DS: PassKit.PKMerchantCapability
    /**
     * Support for the EMV protocol.
     */
    static capabilityEMV: PassKit.PKMerchantCapability
    /**
     * Support for credit cards.
     */
    static capabilityCredit: PassKit.PKMerchantCapability
    /**
     * Support for debit cards.
     */
    static capabilityDebit: PassKit.PKMerchantCapability
}