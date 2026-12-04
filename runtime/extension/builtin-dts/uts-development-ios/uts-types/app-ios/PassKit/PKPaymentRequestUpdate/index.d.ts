import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';

/**
 * Base class for updating the payment request after the user makes changes on the payment sheet.
 */
export class PKPaymentRequestUpdate extends ObjectiveC.NSObject{
    /**
     * Create a payment request update with the specified payment summary items.
     * @paramLabel paymentSummaryItems
     */
    constructor(paymentSummaryItems: PassKit.PKPaymentSummaryItem[]);
    /**
     * The status of this  payment request that indicates if authorization succeeded or failed.
     */
    status: PassKit.PKPaymentAuthorizationStatus
    /**
     * The list of payment summary items for this instance.
     */
    paymentSummaryItems: PassKit.PKPaymentSummaryItem[]
    /**
     * The list of shipping methods available for a payment request.
     */
    shippingMethods: PassKit.PKShippingMethod[]
    /**
     * An optional array of payment token contexts to request multiple payment tokens with one payment token per context. 
     */
    multiTokenContexts: PassKit.PKPaymentTokenContext[]
    recurringPaymentRequest: PassKit.PKRecurringPaymentRequest
    automaticReloadPaymentRequest: PassKit.PKAutomaticReloadPaymentRequest
    /**
     * Create a payment request update with the specified payment summary items.
     */
    constructor();
}