import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetClimateSettingsInCarIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSetClimateSettingsInCarIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSetClimateSettingsInCarIntentResponseCode
}