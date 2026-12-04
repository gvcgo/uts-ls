import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INStartVideoCallIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INStartVideoCallIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INStartVideoCallIntentResponseCode
}