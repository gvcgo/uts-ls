import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INDeleteTasksTaskListResolutionResult extends Intents.INTaskListResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INDeleteTasksTaskListUnsupportedReason): INDeleteTasksTaskListResolutionResult;
    /**
     * @paramLabel taskListResolutionResult
     */
    constructor(taskListResolutionResult: Intents.INTaskListResolutionResult);
}