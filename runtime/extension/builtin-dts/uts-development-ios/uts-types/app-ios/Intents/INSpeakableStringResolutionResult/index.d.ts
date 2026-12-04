import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSpeakableStringResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INSpeakableString): INSpeakableStringResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INSpeakableString[]): INSpeakableStringResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INSpeakableString): INSpeakableStringResolutionResult;
}