import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSearchCallHistoryIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSearchCallHistoryIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSearchCallHistoryIntentResponseCode
    callRecords: Intents.INCallRecord[]
}