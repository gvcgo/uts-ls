import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that defines a summary item for a payment that occurs repeatedly at a specified interval, such as a subscription.
 */
export class PKRecurringPaymentSummaryItem extends PassKit.PKPaymentSummaryItem{
    /**
     * The date of the first payment.
     */
    startDate: Foundation.Date
    /**
     * The amount of time – in calendar units such as day, month, or year – that represents a fraction of the total payment interval.
     */
    intervalUnit: Foundation.NSCalendar.Unit
    /**
     * The number of interval units that make up the total payment interval.
     */
    intervalCount: Swift.Int
    /**
     * The date of the final payment.
     */
    endDate: Foundation.Date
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