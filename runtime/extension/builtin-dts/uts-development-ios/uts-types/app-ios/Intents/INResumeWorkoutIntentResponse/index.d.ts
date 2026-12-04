import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INResumeWorkoutIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INResumeWorkoutIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INResumeWorkoutIntentResponseCode
}