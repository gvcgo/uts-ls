import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INBillTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INBillType): INBillTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INBillType): INBillTypeResolutionResult;
}