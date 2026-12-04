import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetTaskAttributeIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSetTaskAttributeIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSetTaskAttributeIntentResponseCode
    modifiedTask: Intents.INTask
}