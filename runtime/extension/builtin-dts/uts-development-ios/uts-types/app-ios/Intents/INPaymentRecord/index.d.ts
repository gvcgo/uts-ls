import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INPaymentRecord extends ObjectiveC.NSObject{
    /**
     * @paramLabel payee
     * @paramLabel payer
     * @paramLabel currencyAmount
     * @paramLabel paymentMethod
     * @paramLabel note
     * @paramLabel status
     * @paramLabel feeAmount
     */
    constructor(payee: Intents.INPerson, payer: Intents.INPerson, currencyAmount: Intents.INCurrencyAmount, paymentMethod: Intents.INPaymentMethod, note: Swift.String, status: Intents.INPaymentStatus, feeAmount: Intents.INCurrencyAmount);
    /**
     * @paramLabel payee
     * @paramLabel payer
     * @paramLabel currencyAmount
     * @paramLabel paymentMethod
     * @paramLabel note
     * @paramLabel status
     */
    constructor(payee: Intents.INPerson, payer: Intents.INPerson, currencyAmount: Intents.INCurrencyAmount, paymentMethod: Intents.INPaymentMethod, note: Swift.String, status: Intents.INPaymentStatus);
    payee: Intents.INPerson
    payer: Intents.INPerson
    currencyAmount: Intents.INCurrencyAmount
    note: Swift.String
    status: Intents.INPaymentStatus
    paymentMethod: Intents.INPaymentMethod
    feeAmount: Intents.INCurrencyAmount
}