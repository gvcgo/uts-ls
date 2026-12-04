import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPaymentMethodResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INPaymentMethod): INPaymentMethodResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INPaymentMethod[]): INPaymentMethodResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INPaymentMethod): INPaymentMethodResolutionResult;
}