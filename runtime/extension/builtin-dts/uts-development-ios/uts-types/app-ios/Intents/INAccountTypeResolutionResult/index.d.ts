import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INAccountTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INAccountType): INAccountTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INAccountType): INAccountTypeResolutionResult;
}