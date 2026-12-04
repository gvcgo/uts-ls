import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INMessageAttributeOptionsResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INMessageAttributeOptions): INMessageAttributeOptionsResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INMessageAttributeOptions): INMessageAttributeOptionsResolutionResult;
}