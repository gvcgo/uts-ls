import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCarAudioSourceResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCarAudioSource): INCarAudioSourceResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCarAudioSource): INCarAudioSourceResolutionResult;
}