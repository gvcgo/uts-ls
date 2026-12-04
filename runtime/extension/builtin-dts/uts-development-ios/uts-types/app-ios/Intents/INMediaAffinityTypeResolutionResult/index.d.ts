import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INMediaAffinityTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INMediaAffinityType): INMediaAffinityTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INMediaAffinityType): INMediaAffinityTypeResolutionResult;
}