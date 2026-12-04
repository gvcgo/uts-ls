import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INTemporalEventTriggerTypeOptionsResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INTemporalEventTriggerTypeOptions): INTemporalEventTriggerTypeOptionsResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INTemporalEventTriggerTypeOptions): INTemporalEventTriggerTypeOptionsResolutionResult;
}