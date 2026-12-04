import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INPayBillIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INPayBillIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INPayBillIntentResponseCode
    fromAccount: Intents.INPaymentAccount
    billDetails: Intents.INBillDetails
    transactionAmount: Intents.INPaymentAmount
    transactionScheduledDate: Intents.INDateComponentsRange
    transactionNote: Swift.String
}