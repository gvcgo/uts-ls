import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * A type that represents a payment method.
 */
export class PKPaymentNetwork{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An American Express payment card.
     */
    static amex: PassKit.PKPaymentNetwork
    static bancomat: PassKit.PKPaymentNetwork
    static bancontact: PassKit.PKPaymentNetwork
    static carteBancaire: PassKit.PKPaymentNetwork
    /**
     * A Cartes Bancaires payment card.
     */
    static carteBancaires: PassKit.PKPaymentNetwork
    /**
     * A Cartes Bancaires payment card.
     */
    static cartesBancaires: PassKit.PKPaymentNetwork
    /**
     * A China Union Pay payment card.
     */
    static chinaUnionPay: PassKit.PKPaymentNetwork
    /**
     * The Dankort payment card.
     */
    static dankort: PassKit.PKPaymentNetwork
    /**
     * A Discover payment card.
     */
    static discover: PassKit.PKPaymentNetwork
    /**
     * The electronic funds transfer at point of sale (EFTPOS) payment method.
     */
    static eftpos: PassKit.PKPaymentNetwork
    /**
     * An Electron debit card.
     */
    static electron: PassKit.PKPaymentNetwork
    /**
     * The Elo payment card.
     */
    static elo: PassKit.PKPaymentNetwork
    /**
     * An iD payment card.
     */
    static idCredit: PassKit.PKPaymentNetwork
    /**
     * The Interac payment method.
     */
    static interac: PassKit.PKPaymentNetwork
    /**
     * A JCB payment card.
     */
    static JCB: PassKit.PKPaymentNetwork
    /**
     * A mada payment card.
     */
    static mada: PassKit.PKPaymentNetwork
    /**
     * A Maestro payment card.
     */
    static maestro: PassKit.PKPaymentNetwork
    /**
     * A MasterCard payment card.
     */
    static masterCard: PassKit.PKPaymentNetwork
    /**
     * A Mir payment card.
     */
    static mir: PassKit.PKPaymentNetwork
    /**
     * Store credit and debit cards.
     */
    static privateLabel: PassKit.PKPaymentNetwork
    /**
     * A QUICPay payment card.
     */
    static quicPay: PassKit.PKPaymentNetwork
    /**
     * A Suica payment card.
     */
    static suica: PassKit.PKPaymentNetwork
    /**
     * A Visa payment card.
     */
    static visa: PassKit.PKPaymentNetwork
    /**
     * A Visa V Pay payment card.
     */
    static vPay: PassKit.PKPaymentNetwork
    /**
     * A QR code used for payment.
     */
    static barcode: PassKit.PKPaymentNetwork
    /**
     * A Girocard payment method.
     */
    static girocard: PassKit.PKPaymentNetwork
    /**
     * A WAON payment card.
     */
    static waon: PassKit.PKPaymentNetwork
    /**
     * A Nanaco payment card.
     */
    static nanaco: PassKit.PKPaymentNetwork
}