import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetCarLockStatusIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSetCarLockStatusIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSetCarLockStatusIntentResponseCode
}