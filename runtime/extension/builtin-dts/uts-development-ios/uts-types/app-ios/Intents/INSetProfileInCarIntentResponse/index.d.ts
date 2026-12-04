import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetProfileInCarIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSetProfileInCarIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSetProfileInCarIntentResponseCode
}