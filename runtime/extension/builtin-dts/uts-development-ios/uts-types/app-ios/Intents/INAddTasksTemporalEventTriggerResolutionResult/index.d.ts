import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INAddTasksTemporalEventTriggerResolutionResult extends Intents.INTemporalEventTriggerResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INAddTasksTemporalEventTriggerUnsupportedReason): INAddTasksTemporalEventTriggerResolutionResult;
    /**
     * @paramLabel temporalEventTriggerResolutionResult
     */
    constructor(temporalEventTriggerResolutionResult: Intents.INTemporalEventTriggerResolutionResult);
}