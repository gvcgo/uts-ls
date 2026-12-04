import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INPauseWorkoutIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INPauseWorkoutIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INPauseWorkoutIntentResponseCode
}