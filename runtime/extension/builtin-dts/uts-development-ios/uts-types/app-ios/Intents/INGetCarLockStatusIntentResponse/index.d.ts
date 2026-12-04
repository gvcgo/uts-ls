import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INGetCarLockStatusIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INGetCarLockStatusIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INGetCarLockStatusIntentResponseCode
    locked: Swift.Bool
}