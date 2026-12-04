import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCurrencyAmountResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCurrencyAmount): INCurrencyAmountResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INCurrencyAmount[]): INCurrencyAmountResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCurrencyAmount): INCurrencyAmountResolutionResult;
}