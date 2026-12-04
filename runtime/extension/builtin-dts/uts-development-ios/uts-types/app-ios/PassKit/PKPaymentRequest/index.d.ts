import * as ObjectiveC from 'ObjectiveC';
import * as AddressBook from 'AddressBook';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that represents a request for payment, including information about payment processing capabilities, the payment amount, and shipping information.
 */
export class PKPaymentRequest extends ObjectiveC.NSObject{
    /**
     * Returns the list of available payment methods that are supported by Apple Pay.
     */
    static availableNetworks(): PassKit.PKPaymentNetwork[];
    /**
     * Creates a contact error with the supplied field and user-facing error message.
     * @paramLabel withContactField
     * @paramLabel localizedDescription
     */
    static paymentContactInvalidError(withContactField: PassKit.PKContactField, localizedDescription: Swift.String): Error;
    /**
     * Creates a shipping address error with the supplied key and user-facing error message.
     * @paramLabel withKey
     * @paramLabel localizedDescription
     */
    static paymentShippingAddressInvalidError(withKey: Swift.String, localizedDescription: Swift.String): Error;
    /**
     * Creates a billing address error with the supplied key and user-facing error message.
     * @paramLabel withKey
     * @paramLabel localizedDescription
     */
    static paymentBillingAddressInvalidError(withKey: Swift.String, localizedDescription: Swift.String): Error;
    /**
     * Creates an error for an unserviceable address, with the supplied user-facing error message.
     * @paramLabel withLocalizedDescription
     */
    static paymentShippingAddressUnserviceableError(withLocalizedDescription: Swift.String): Error;
    /**
     * Your merchant identifier.
     */
    merchantIdentifier: Swift.String
    /**
     * The merchant’s two-letter ISO 3166 country code.
     */
    countryCode: Swift.String
    /**
     * The payment methods that you support.
     */
    supportedNetworks: PassKit.PKPaymentNetwork[]
    /**
     * A bit field of the payment processing protocols and card types that you support.
     */
    merchantCapabilities: PassKit.PKMerchantCapability
    /**
     * A Boolean value that determines whether the payment sheet displays the coupon code field.
     */
    supportsCouponCode: Swift.Bool
    /**
     * The initial coupon code for the payment request.
     */
    couponCode: Swift.String
    /**
     * An array of payment summary item objects that summarize the amount of the payment.
     */
    paymentSummaryItems: PassKit.PKPaymentSummaryItem[]
    /**
     * The three-letter ISO 4217 currency code that determines the currency this payment request uses.
     */
    currencyCode: Swift.String
    /**
     * A list of fields that you need for a billing contact in order to process the transaction.
     */
    requiredBillingContactFields: Swift.Set<PassKit.PKContactField>
    /**
     * A bit field of billing address fields that you need in order to process the transaction.
     */
    requiredBillingAddressFields: PassKit.PKAddressField
    /**
     * A prepopulated billing address.
     */
    billingContact: PassKit.PKContact
    /**
     * A list of fields that you need for a shipping contact in order to process the transaction.
     */
    requiredShippingContactFields: Swift.Set<PassKit.PKContactField>
    /**
     * A bit field of shipping address fields that you need in order to process the transaction.
     */
    requiredShippingAddressFields: PassKit.PKAddressField
    /**
     * A prepopulated shipping address.
     */
    shippingContact: PassKit.PKContact
    /**
     * An array of shipping method objects that describe the supported shipping methods.
     */
    shippingMethods: PassKit.PKShippingMethod[]
    /**
     * The type of shipping used by this request.
     */
    shippingType: PassKit.PKShippingType
    /**
     * A value that indicates if the shipping mode prevents the user from editing the shipping address.
     */
    shippingContactEditingMode: PassKit.PKShippingContactEditingMode
    /**
     * Application-specific data or state.
     */
    applicationData: Foundation.Data
    /**
     * A list of ISO 3166 country codes to limit payments to cards from specific countries or regions.
     */
    supportedCountries: Swift.Set<Swift.String>
    /**
     * A prepopulated shipping address.
     */
    shippingAddress: AddressBook.ABRecord
    /**
     * A prepopulated billing address.
     */
    billingAddress: AddressBook.ABRecord
    /**
     * An array of payment token contexts to request multiple payment tokens with one payment token per context.
     */
    multiTokenContexts: PassKit.PKPaymentTokenContext[]
    /**
     * An optional request to set up a recurring payment, typically a subscription.
     */
    recurringPaymentRequest: PassKit.PKRecurringPaymentRequest
    /**
     * An optional request to set up an automatic reload payment, such as a store card top-up.
     */
    automaticReloadPaymentRequest: PassKit.PKAutomaticReloadPaymentRequest
    constructor();
    /**
     * Returns an error object that indicates an invalid coupon.
     * @paramLabel localizedDescription
     */
    static paymentCouponCodeInvalidError(localizedDescription: Swift.String): Error;
    /**
     * Returns an error object that indicates an expired coupon.
     * @paramLabel localizedDescription
     */
    static paymentCouponCodeExpiredError(localizedDescription: Swift.String): Error;
}