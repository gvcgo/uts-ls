import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INStartWorkoutIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INStartWorkoutIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INStartWorkoutIntentResponseCode
}