import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INDeleteTasksIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INDeleteTasksIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INDeleteTasksIntentResponseCode
    deletedTasks: Intents.INTask[]
}