import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INStartAudioCallIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INStartAudioCallIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INStartAudioCallIntentResponseCode
}