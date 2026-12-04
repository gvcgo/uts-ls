import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INVisualCodeTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INVisualCodeType): INVisualCodeTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INVisualCodeType): INVisualCodeTypeResolutionResult;
}