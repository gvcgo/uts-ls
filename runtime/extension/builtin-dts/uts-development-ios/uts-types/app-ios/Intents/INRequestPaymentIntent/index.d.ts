import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INRequestPaymentIntent extends Intents.INIntent{
    /**
     * @paramLabel payer
     * @paramLabel currencyAmount
     * @paramLabel note
     */
    constructor(payer: Intents.INPerson, currencyAmount: Intents.INCurrencyAmount, note: Swift.String);
    payer: Intents.INPerson
    currencyAmount: Intents.INCurrencyAmount
    note: Swift.String
    constructor();
}