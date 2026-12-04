import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INStartCallIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INStartCallIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INStartCallIntentResponseCode
}