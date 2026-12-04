import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPaymentAccountResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INPaymentAccount): INPaymentAccountResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INPaymentAccount[]): INPaymentAccountResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INPaymentAccount): INPaymentAccountResolutionResult;
}