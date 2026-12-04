import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';

/**
 * An object that updates the payment request after the shipping method changed.
 */
export class PKPaymentRequestShippingMethodUpdate extends PassKit.PKPaymentRequestUpdate{
    /**
     * @paramLabel paymentSummaryItems
     */
    constructor(paymentSummaryItems: PassKit.PKPaymentSummaryItem[]);
    constructor();
}