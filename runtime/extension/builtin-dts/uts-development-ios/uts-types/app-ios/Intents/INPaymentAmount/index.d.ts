import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPaymentAmount extends ObjectiveC.NSObject{
    /**
     * @paramLabel amountType
     * @paramLabel amount
     */
    constructor(amountType: Intents.INAmountType, amount: Intents.INCurrencyAmount);
    amount: Intents.INCurrencyAmount
    amountType: Intents.INAmountType
}