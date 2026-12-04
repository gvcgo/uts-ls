import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INLocationSearchTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INLocationSearchType): INLocationSearchTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INLocationSearchType): INLocationSearchTypeResolutionResult;
}