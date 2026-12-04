import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetDefrosterSettingsInCarIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSetDefrosterSettingsInCarIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSetDefrosterSettingsInCarIntentResponseCode
}