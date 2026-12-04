import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INTransferMoneyIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INTransferMoneyIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INTransferMoneyIntentResponseCode
    fromAccount: Intents.INPaymentAccount
    toAccount: Intents.INPaymentAccount
    transactionAmount: Intents.INPaymentAmount
    transactionScheduledDate: Intents.INDateComponentsRange
    transactionNote: Swift.String
    transferFee: Intents.INCurrencyAmount
}