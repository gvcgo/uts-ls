import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Contains the configuration data for a view controller that lets the user add a payment pass. 
 */
export class PKAddPaymentPassRequestConfiguration extends ObjectiveC.NSObject{
    /**
     * Instantiates a new request configuration with the given encryption scheme.
     * @paramLabel encryptionScheme
     */
    constructor(encryptionScheme: PassKit.PKEncryptionScheme);
    /**
     * The encryption scheme to be used in this request.
     */
    encryptionScheme: PassKit.PKEncryptionScheme
    /**
     * A value that indicates whether a pass is for access or for payment use.
     */
    style: PassKit.PKAddPaymentPassStyle
    /**
     * The name of the person as shown on the card.
     */
    cardholderName: Swift.String
    /**
     * The last four or five digits of the card’s number.
     */
    primaryAccountSuffix: Swift.String
    /**
     * An array of labeled values that describe a card.
     */
    cardDetails: PassKit.PKLabeledValue[]
    /**
     * A short description of the card.
     */
    localizedDescription: Swift.String
    /**
     * A primary account identifier, used to filter out pass libraries.
     */
    primaryAccountIdentifier: Swift.String
    /**
     * The payment network.
     */
    paymentNetwork: PassKit.PKPaymentNetwork
    productIdentifiers: Swift.Set<Swift.String>
    /**
     * A Boolean value that indicates whether the payment pass requires the Felica Secure Element.
     */
    requiresFelicaSecureElement: Swift.Bool
    /**
     * Instantiates a new request configuration with the given encryption scheme.
     */
    constructor();
}