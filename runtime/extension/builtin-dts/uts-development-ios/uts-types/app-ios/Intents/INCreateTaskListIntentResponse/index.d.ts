import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INCreateTaskListIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INCreateTaskListIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INCreateTaskListIntentResponseCode
    createdTaskList: Intents.INTaskList
}