export * from "./Reason"

import * as ProximityReader from 'ProximityReader';
import * as Swift from 'Swift';

/**
 * A request to verify details for a contactless payment card.
 */
export class PaymentCardVerificationRequest{
    /**
     * The ISO 4217 code that indicates the currency type.
     */
    currencyCode: Swift.String
    /**
     * The reason you asked to verify someone’s card.
     */
    verificationReason: ProximityReader.PaymentCardVerificationRequest.Reason
    /**
     * Creates a new verification request using the specified currency and reason information.
     * @paramLabel currencyCode
     * @paramLabel for
     */
    constructor(currencyCode: Swift.String, _for: ProximityReader.PaymentCardVerificationRequest.Reason);
}