import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPlaybackRepeatModeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INPlaybackRepeatMode): INPlaybackRepeatModeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INPlaybackRepeatMode): INPlaybackRepeatModeResolutionResult;
}