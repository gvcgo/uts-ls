import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSnoozeTasksTaskResolutionResult extends Intents.INTaskResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INSnoozeTasksTaskUnsupportedReason): INSnoozeTasksTaskResolutionResult;
    /**
     * @paramLabel taskResolutionResult
     */
    constructor(taskResolutionResult: Intents.INTaskResolutionResult);
}