import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSendPaymentIntent extends Intents.INIntent{
    /**
     * @paramLabel payee
     * @paramLabel currencyAmount
     * @paramLabel note
     */
    constructor(payee: Intents.INPerson, currencyAmount: Intents.INCurrencyAmount, note: Swift.String);
    payee: Intents.INPerson
    currencyAmount: Intents.INCurrencyAmount
    note: Swift.String
    constructor();
}