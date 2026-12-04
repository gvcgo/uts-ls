import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INTemporalEventTriggerResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INTemporalEventTrigger): INTemporalEventTriggerResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INTemporalEventTrigger[]): INTemporalEventTriggerResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INTemporalEventTrigger): INTemporalEventTriggerResolutionResult;
}