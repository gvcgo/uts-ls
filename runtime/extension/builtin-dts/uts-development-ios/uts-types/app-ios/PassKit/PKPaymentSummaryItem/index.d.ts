import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that defines a summary item in a payment request—for example, total, tax, discount, or grand total.
 */
export class PKPaymentSummaryItem extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a summary item with the given label, amount, and type.
     * @paramLabel label
     * @paramLabel amount
     */
    constructor(label: Swift.String, amount: Foundation.NSDecimalNumber);
    /**
     * Initializes and returns a summary item with the given label, amount, and type.
     * @paramLabel label
     * @paramLabel amount
     * @paramLabel type
     */
    constructor(label: Swift.String, amount: Foundation.NSDecimalNumber, type: PassKit.PKPaymentSummaryItemType);
    /**
     * A short, localized description of the item.
     */
    label: Swift.String
    /**
     * The summary item’s amount.
     */
    amount: Foundation.NSDecimalNumber
    /**
     * The summary item’s type that indicates whether the amount is final.
     */
    type: PassKit.PKPaymentSummaryItemType
    /**
     * Initializes and returns a summary item with the given label, amount, and type.
     */
    constructor();
}