import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INTransferMoneyIntent extends Intents.INIntent{
    /**
     * @paramLabel from
     * @paramLabel to
     * @paramLabel transactionAmount
     * @paramLabel transactionScheduledDate
     * @paramLabel transactionNote
     */
    constructor(from: Intents.INPaymentAccount, to: Intents.INPaymentAccount, transactionAmount: Intents.INPaymentAmount, transactionScheduledDate: Intents.INDateComponentsRange, transactionNote: Swift.String);
    fromAccount: Intents.INPaymentAccount
    toAccount: Intents.INPaymentAccount
    transactionAmount: Intents.INPaymentAmount
    transactionScheduledDate: Intents.INDateComponentsRange
    transactionNote: Swift.String
    constructor();
}