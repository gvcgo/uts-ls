import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSendPaymentIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSendPaymentIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSendPaymentIntentResponseCode
    paymentRecord: Intents.INPaymentRecord
}