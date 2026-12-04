import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INShortcutReference extends ObjectiveC.NSObject{
    intent: Intents.INIntent
    userActivity: Foundation.NSUserActivity
    /**
     * @paramLabel intent
     */
    constructor(intent: Intents.INIntent);
    /**
     * @paramLabel userActivity
     */
    constructor(userActivity: Foundation.NSUserActivity);
}