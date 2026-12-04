import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INAddTasksTargetTaskListResolutionResult extends Intents.INTaskListResolutionResult{
    /**
     * @paramLabel with
     * @paramLabel forReason
     */
    static confirmationRequired(_with: Intents.INTaskList, forReason: Intents.INAddTasksTargetTaskListConfirmationReason): INAddTasksTargetTaskListResolutionResult;
    /**
     * @paramLabel taskListResolutionResult
     */
    constructor(taskListResolutionResult: Intents.INTaskListResolutionResult);
}