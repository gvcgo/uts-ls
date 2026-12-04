import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * An object that defines a shipping method for delivering physical goods.
 */
export class PKShippingMethod extends PassKit.PKPaymentSummaryItem{
    /**
     * A unique identifier for the shipping method, used by the app.
     */
    identifier: Swift.String
    /**
     * A user-readable description of the shipping method.
     */
    detail: Swift.String
    /**
     * An expected range of delivery or shipping dates for a package, or the time range when an item is available for pickup.
     */
    dateComponentsRange: PassKit.PKDateComponentsRange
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