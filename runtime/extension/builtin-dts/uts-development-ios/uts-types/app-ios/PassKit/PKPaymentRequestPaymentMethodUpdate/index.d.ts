import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';

/**
 * An object that updates the payment request after the payment method changes.
 */
export class PKPaymentRequestPaymentMethodUpdate extends PassKit.PKPaymentRequestUpdate{
    /**
     * Creates a payment-method update with your specified payment summary items.
     * @paramLabel errors
     * @paramLabel paymentSummaryItems
     */
    constructor(errors: Error[], paymentSummaryItems: PassKit.PKPaymentSummaryItem[]);
    /**
     * An array of payment-method errors that the user must resolve.
     */
    errors: 
    /**
     * Creates a payment-method update with your specified payment summary items.
     * @paramLabel paymentSummaryItems
     */
    constructor(paymentSummaryItems: PassKit.PKPaymentSummaryItem[]);
    /**
     * Creates a payment-method update with your specified payment summary items.
     */
    constructor();
}