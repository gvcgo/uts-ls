import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INPayBillIntent extends Intents.INIntent{
    /**
     * @paramLabel billPayee
     * @paramLabel from
     * @paramLabel transactionAmount
     * @paramLabel transactionScheduledDate
     * @paramLabel transactionNote
     * @paramLabel billType
     * @paramLabel dueDate
     */
    constructor(billPayee: Intents.INBillPayee, from: Intents.INPaymentAccount, transactionAmount: Intents.INPaymentAmount, transactionScheduledDate: Intents.INDateComponentsRange, transactionNote: Swift.String, billType: Intents.INBillType, dueDate: Intents.INDateComponentsRange);
    billPayee: Intents.INBillPayee
    fromAccount: Intents.INPaymentAccount
    transactionAmount: Intents.INPaymentAmount
    transactionScheduledDate: Intents.INDateComponentsRange
    transactionNote: Swift.String
    billType: Intents.INBillType
    dueDate: Intents.INDateComponentsRange
    constructor();
}