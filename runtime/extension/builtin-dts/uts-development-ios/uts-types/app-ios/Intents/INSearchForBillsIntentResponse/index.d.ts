import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSearchForBillsIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSearchForBillsIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSearchForBillsIntentResponseCode
    bills: Intents.INBillDetails[]
}