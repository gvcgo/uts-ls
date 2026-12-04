import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

/**
 * Contains the card data needed to add a card to Apple Pay.
 */
export class PKAddPaymentPassRequest extends ObjectiveC.NSObject{
    constructor();
    /**
     * An encrypted JSON file containing the sensitive information needed to add a card to Apple Pay.
     */
    encryptedPassData: Foundation.Data
    /**
     * The request’s activation data.
     */
    activationData: Foundation.Data
    /**
     * The ephemeral public key used by elliptic curve cryptography (ECC).
     */
    ephemeralPublicKey: Foundation.Data
    wrappedKey: Foundation.Data
}