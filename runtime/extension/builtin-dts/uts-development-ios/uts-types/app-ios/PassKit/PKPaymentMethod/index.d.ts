import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * An object that contains information about payment methods.           
 */
export class PKPaymentMethod extends ObjectiveC.NSObject{
    /**
     * A string, suitable for display, that describes the card.
     */
    displayName: Swift.String
    /**
     * A string, suitable for display, that describes the payment network for the card.
     */
    network: PassKit.PKPaymentNetwork
    /**
     * A value that represents the card’s type.
     */
    type: PassKit.PKPaymentMethodType
    /**
     * The accompanying payment pass.
     */
    paymentPass: PassKit.PKPaymentPass
    /**
     * The accompanying Secure Element pass.
     */
    secureElementPass: PassKit.PKSecureElementPass
    /**
     * The user’s billing address.
     */
    billingAddress: Contacts.CNContact
    constructor();
}