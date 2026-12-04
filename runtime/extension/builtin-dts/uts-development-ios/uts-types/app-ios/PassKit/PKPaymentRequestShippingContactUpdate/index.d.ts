import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';

/**
 * An object that updates the payment request after the shipping contact information changes.
 */
export class PKPaymentRequestShippingContactUpdate extends PassKit.PKPaymentRequestUpdate{
    /**
     * Creates a shipping contact update with your specified payment summary items and shipping methods.
     * @paramLabel errors
     * @paramLabel paymentSummaryItems
     * @paramLabel shippingMethods
     */
    constructor(errors: Error[], paymentSummaryItems: PassKit.PKPaymentSummaryItem[], shippingMethods: PassKit.PKShippingMethod[]);
    /**
     * An array of shipping methods.
     */
    shippingMethods: PassKit.PKShippingMethod[]
    /**
     * An array of shipping contact information errors that the user must resolve. 
     */
    errors: 
    /**
     * Creates a shipping contact update with your specified payment summary items and shipping methods.
     * @paramLabel paymentSummaryItems
     */
    constructor(paymentSummaryItems: PassKit.PKPaymentSummaryItem[]);
    /**
     * Creates a shipping contact update with your specified payment summary items and shipping methods.
     */
    constructor();
}