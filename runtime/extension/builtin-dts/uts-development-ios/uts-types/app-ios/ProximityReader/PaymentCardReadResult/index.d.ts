import * as Swift from 'Swift';

/**
 * The result of a payment card read operation.
 */
export class PaymentCardReadResult{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Swift.String
    /**
     * A Base64-encoded string that contains the encrypted payment information
 
to send to your payment provider.
     */
    paymentCardData: Swift.String
    /**
     * A Base64-encoded string that contains general cardholder data in
 
type-length-value (TLV) format.
     */
    generalCardData: Swift.String
}