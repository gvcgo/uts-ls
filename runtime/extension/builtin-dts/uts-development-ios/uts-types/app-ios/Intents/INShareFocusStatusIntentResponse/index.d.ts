import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INShareFocusStatusIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INShareFocusStatusIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INShareFocusStatusIntentResponseCode
}