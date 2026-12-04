import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSendMessageIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSendMessageIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSendMessageIntentResponseCode
    sentMessages: Intents.INMessage[]
    sentMessage: Intents.INMessage
}