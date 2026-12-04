import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSaveProfileInCarIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSaveProfileInCarIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSaveProfileInCarIntentResponseCode
}