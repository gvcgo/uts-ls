import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INRadioTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INRadioType): INRadioTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INRadioType): INRadioTypeResolutionResult;
}