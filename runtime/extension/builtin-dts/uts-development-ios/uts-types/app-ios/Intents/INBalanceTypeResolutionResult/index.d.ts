import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INBalanceTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INBalanceType): INBalanceTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INBalanceType): INBalanceTypeResolutionResult;
}