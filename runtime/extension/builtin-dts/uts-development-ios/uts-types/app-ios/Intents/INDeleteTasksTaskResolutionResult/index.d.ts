import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INDeleteTasksTaskResolutionResult extends Intents.INTaskResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INDeleteTasksTaskUnsupportedReason): INDeleteTasksTaskResolutionResult;
    /**
     * @paramLabel taskResolutionResult
     */
    constructor(taskResolutionResult: Intents.INTaskResolutionResult);
}