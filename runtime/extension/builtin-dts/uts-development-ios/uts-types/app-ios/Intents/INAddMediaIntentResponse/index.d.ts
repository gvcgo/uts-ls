import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INAddMediaIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INAddMediaIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INAddMediaIntentResponseCode
}