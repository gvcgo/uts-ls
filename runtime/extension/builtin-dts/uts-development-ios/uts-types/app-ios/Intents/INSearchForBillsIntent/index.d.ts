import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSearchForBillsIntent extends Intents.INIntent{
    /**
     * @paramLabel billPayee
     * @paramLabel paymentDateRange
     * @paramLabel billType
     * @paramLabel status
     * @paramLabel dueDateRange
     */
    constructor(billPayee: Intents.INBillPayee, paymentDateRange: Intents.INDateComponentsRange, billType: Intents.INBillType, status: Intents.INPaymentStatus, dueDateRange: Intents.INDateComponentsRange);
    billPayee: Intents.INBillPayee
    paymentDateRange: Intents.INDateComponentsRange
    billType: Intents.INBillType
    status: Intents.INPaymentStatus
    dueDateRange: Intents.INDateComponentsRange
    constructor();
}