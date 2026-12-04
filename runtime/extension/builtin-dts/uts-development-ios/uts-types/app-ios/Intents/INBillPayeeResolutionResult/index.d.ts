import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INBillPayeeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INBillPayee): INBillPayeeResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INBillPayee[]): INBillPayeeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INBillPayee): INBillPayeeResolutionResult;
}