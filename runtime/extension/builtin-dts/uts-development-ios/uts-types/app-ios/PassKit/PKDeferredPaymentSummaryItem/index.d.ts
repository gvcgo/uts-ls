import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';

/**
 * An object that defines a summary item for a payment that’s charged at a later date, such as a pre-order.
 */
export class PKDeferredPaymentSummaryItem extends PassKit.PKPaymentSummaryItem{
    /**
     * The date, in the future, of the payment.
     */
    deferredDate: Foundation.Date
    /**
     * @paramLabel label
     * @paramLabel amount
     */
    constructor(label: Swift.String, amount: Foundation.NSDecimalNumber);
    /**
     * @paramLabel label
     * @paramLabel amount
     * @paramLabel type
     */
    constructor(label: Swift.String, amount: Foundation.NSDecimalNumber, type: PassKit.PKPaymentSummaryItemType);
    constructor();
}