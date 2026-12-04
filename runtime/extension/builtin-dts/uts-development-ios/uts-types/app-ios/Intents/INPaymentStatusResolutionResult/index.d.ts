import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPaymentStatusResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INPaymentStatus): INPaymentStatusResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INPaymentStatus): INPaymentStatusResolutionResult;
}