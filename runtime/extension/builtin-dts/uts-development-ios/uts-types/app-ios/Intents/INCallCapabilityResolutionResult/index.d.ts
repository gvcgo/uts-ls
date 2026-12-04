import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCallCapabilityResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCallCapability): INCallCapabilityResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCallCapability): INCallCapabilityResolutionResult;
}