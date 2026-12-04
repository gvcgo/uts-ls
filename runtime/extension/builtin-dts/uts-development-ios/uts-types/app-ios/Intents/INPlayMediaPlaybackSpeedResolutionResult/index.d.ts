import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPlayMediaPlaybackSpeedResolutionResult extends Intents.INDoubleResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INPlayMediaPlaybackSpeedUnsupportedReason): INPlayMediaPlaybackSpeedResolutionResult;
    /**
     * @paramLabel doubleResolutionResult
     */
    constructor(doubleResolutionResult: Intents.INDoubleResolutionResult);
}