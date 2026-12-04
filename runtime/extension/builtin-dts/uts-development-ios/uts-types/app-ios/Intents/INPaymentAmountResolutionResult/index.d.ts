import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPaymentAmountResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INPaymentAmount): INPaymentAmountResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INPaymentAmount[]): INPaymentAmountResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INPaymentAmount): INPaymentAmountResolutionResult;
}