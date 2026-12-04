import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INBillDetails extends ObjectiveC.NSObject{
    /**
     * @paramLabel billType
     * @paramLabel paymentStatus
     * @paramLabel billPayee
     * @paramLabel amountDue
     * @paramLabel minimumDue
     * @paramLabel lateFee
     * @paramLabel dueDate
     * @paramLabel paymentDate
     */
    constructor(billType: Intents.INBillType, paymentStatus: Intents.INPaymentStatus, billPayee: Intents.INBillPayee, amountDue: Intents.INCurrencyAmount, minimumDue: Intents.INCurrencyAmount, lateFee: Intents.INCurrencyAmount, dueDate: Foundation.DateComponents, paymentDate: Foundation.DateComponents);
    billPayee: Intents.INBillPayee
    amountDue: Intents.INCurrencyAmount
    minimumDue: Intents.INCurrencyAmount
    lateFee: Intents.INCurrencyAmount
    dueDate: Foundation.DateComponents
    paymentDate: Foundation.DateComponents
    billType: Intents.INBillType
    paymentStatus: Intents.INPaymentStatus
}