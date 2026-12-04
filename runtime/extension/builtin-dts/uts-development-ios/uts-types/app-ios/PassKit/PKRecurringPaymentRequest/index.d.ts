import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * A class that represents a request to set up a recurring payment, typically a subscription.
 */
export class PKRecurringPaymentRequest extends ObjectiveC.NSObject{
    /**
     * A description that you provide of the recurring payment and that Apple Pay displays to the user in the payment sheet. 
     */
    paymentDescription: Swift.String
    /**
     * The regular billing cycle for the recurring payment, including start and end dates, an interval, and an interval count.
     */
    regularBilling: PassKit.PKRecurringPaymentSummaryItem
    /**
     * The trial billing cycle for the recurring payment.
     */
    trialBilling: PassKit.PKRecurringPaymentSummaryItem
    /**
     * A localized billing agreement that the payment sheet displays to the user before the user authorizes the payment.
     */
    billingAgreement: Swift.String
    /**
     * A URL to a web page where the user can update or delete the payment method for the recurring payment.
     */
    managementURL: Foundation.URL
    /**
     * A URL you provide to receive life cycle notifications from the Apple Pay servers about the Apple Pay merchant token for the recurring payment.
     */
    tokenNotificationURL: Foundation.URL
    /**
     * Create a recurring payment object with a description, regular billing information, and a management URL.
     * @paramLabel paymentDescription
     * @paramLabel regularBilling
     * @paramLabel managementURL
     */
    constructor(paymentDescription: Swift.String, regularBilling: PassKit.PKRecurringPaymentSummaryItem, managementURL: Foundation.URL);
}