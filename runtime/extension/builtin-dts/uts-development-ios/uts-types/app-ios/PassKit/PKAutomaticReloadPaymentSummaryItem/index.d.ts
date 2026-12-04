import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';

/**
 * An object that defines a summary item for an automatic reload or refill payment, such as a store card top-up.
 */
export class PKAutomaticReloadPaymentSummaryItem extends PassKit.PKPaymentSummaryItem{
    /**
     * The balance an account reaches before you apply the automatic reload amount.
     */
    thresholdAmount: Foundation.NSDecimalNumber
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