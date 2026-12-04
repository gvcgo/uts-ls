import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INAddTasksIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INAddTasksIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INAddTasksIntentResponseCode
    modifiedTaskList: Intents.INTaskList
    addedTasks: Intents.INTask[]
}