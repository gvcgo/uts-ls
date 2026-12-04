import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSearchForAccountsIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSearchForAccountsIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSearchForAccountsIntentResponseCode
    accounts: Intents.INPaymentAccount[]
}