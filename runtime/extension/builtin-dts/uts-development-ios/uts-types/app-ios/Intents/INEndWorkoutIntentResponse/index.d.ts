import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INEndWorkoutIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INEndWorkoutIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INEndWorkoutIntentResponseCode
}