import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSetTaskAttributeTemporalEventTriggerResolutionResult extends Intents.INTemporalEventTriggerResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INSetTaskAttributeTemporalEventTriggerUnsupportedReason): INSetTaskAttributeTemporalEventTriggerResolutionResult;
    /**
     * @paramLabel temporalEventTriggerResolutionResult
     */
    constructor(temporalEventTriggerResolutionResult: Intents.INTemporalEventTriggerResolutionResult);
}