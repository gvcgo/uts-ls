import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetMessageAttributeIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSetMessageAttributeIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSetMessageAttributeIntentResponseCode
}