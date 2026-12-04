import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INRelativeReferenceResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INRelativeReference): INRelativeReferenceResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INRelativeReference): INRelativeReferenceResolutionResult;
}