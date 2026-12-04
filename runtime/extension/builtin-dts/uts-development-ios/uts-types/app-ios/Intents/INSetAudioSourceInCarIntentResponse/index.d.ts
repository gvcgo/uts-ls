import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetAudioSourceInCarIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSetAudioSourceInCarIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSetAudioSourceInCarIntentResponseCode
}