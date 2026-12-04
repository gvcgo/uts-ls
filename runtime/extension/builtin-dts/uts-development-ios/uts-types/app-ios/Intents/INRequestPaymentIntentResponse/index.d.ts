import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INRequestPaymentIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INRequestPaymentIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INRequestPaymentIntentResponseCode
    paymentRecord: Intents.INPaymentRecord
}