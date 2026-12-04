import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INPlayMediaIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INPlayMediaIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INPlayMediaIntentResponseCode
    nowPlayingInfo: 
}