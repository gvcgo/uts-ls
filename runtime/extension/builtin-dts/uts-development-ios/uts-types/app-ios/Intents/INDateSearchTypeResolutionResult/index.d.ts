import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INDateSearchTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INDateSearchType): INDateSearchTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INDateSearchType): INDateSearchTypeResolutionResult;
}