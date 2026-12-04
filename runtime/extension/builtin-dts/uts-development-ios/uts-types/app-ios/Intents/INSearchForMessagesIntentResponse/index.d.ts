import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSearchForMessagesIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSearchForMessagesIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSearchForMessagesIntentResponseCode
    messages: Intents.INMessage[]
}