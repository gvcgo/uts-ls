import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * A class that represents a request to set up an automatic reload payment, such as a store card top-up or a prepaid account.
 */
export class PKAutomaticReloadPaymentRequest extends ObjectiveC.NSObject{
    /**
     * A description that you provide of the automatic reload payment and that Apple Pay displays to the user in the payment sheet.
     */
    paymentDescription: Swift.String
    /**
     * Summary items that contain the top-up amount and balance threshold amount for the automatic reload payment.
     */
    automaticReloadBilling: PassKit.PKAutomaticReloadPaymentSummaryItem
    /**
     * A localized billing agreement that the payment sheet displays to the user before the user authorizes the payment.
     */
    billingAgreement: Swift.String
    /**
     * A URL to a web page where the user can manage and delete the payment method for the automatic reload payment.
     */
    managementURL: Foundation.URL
    /**
     * A URL you provide to receive life cycle notifications from the Apple Pay servers about the Apple Pay Merchant Token for the automatic reload payment.
     */
    tokenNotificationURL: Foundation.URL
    /**
     * Create an automatic reload payment object with a description, automatic billing information, and a management URL.
     * @paramLabel paymentDescription
     * @paramLabel automaticReloadBilling
     * @paramLabel managementURL
     */
    constructor(paymentDescription: Swift.String, automaticReloadBilling: PassKit.PKAutomaticReloadPaymentSummaryItem, managementURL: Foundation.URL);
}