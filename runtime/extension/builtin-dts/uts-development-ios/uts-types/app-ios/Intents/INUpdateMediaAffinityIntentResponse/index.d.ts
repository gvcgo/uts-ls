import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INUpdateMediaAffinityIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INUpdateMediaAffinityIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INUpdateMediaAffinityIntentResponseCode
}