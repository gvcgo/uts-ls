import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INMessageAttributeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INMessageAttribute): INMessageAttributeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INMessageAttribute): INMessageAttributeResolutionResult;
}