import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSendRideFeedbackIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSendRideFeedbackIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSendRideFeedbackIntentResponseCode
}