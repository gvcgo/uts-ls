import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSnoozeTasksIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSnoozeTasksIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSnoozeTasksIntentResponseCode
    snoozedTasks: Intents.INTask[]
}