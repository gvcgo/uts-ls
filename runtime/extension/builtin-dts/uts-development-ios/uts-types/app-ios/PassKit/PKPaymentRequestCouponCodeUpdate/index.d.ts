import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';

/**
 * An object that updates the payment request after the coupon code changes.
 */
export class PKPaymentRequestCouponCodeUpdate extends PassKit.PKPaymentRequestUpdate{
    /**
     * Creates a payment coupon update with your specified payment summary items, errors, and shipping methods.
     * @paramLabel errors
     * @paramLabel paymentSummaryItems
     * @paramLabel shippingMethods
     */
    constructor(errors: Error[], paymentSummaryItems: PassKit.PKPaymentSummaryItem[], shippingMethods: PassKit.PKShippingMethod[]);
    /**
     * An array of errors for the coupon code that the user must resolve.
     */
    errors: 
    /**
     * Creates a payment coupon update with your specified payment summary items, errors, and shipping methods.
     * @paramLabel paymentSummaryItems
     */
    constructor(paymentSummaryItems: PassKit.PKPaymentSummaryItem[]);
    /**
     * Creates a payment coupon update with your specified payment summary items, errors, and shipping methods.
     */
    constructor();
}