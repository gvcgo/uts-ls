import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetSeatSettingsInCarIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSetSeatSettingsInCarIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSetSeatSettingsInCarIntentResponseCode
}