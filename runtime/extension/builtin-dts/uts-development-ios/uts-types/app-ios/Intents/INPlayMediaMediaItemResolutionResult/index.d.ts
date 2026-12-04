import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPlayMediaMediaItemResolutionResult extends Intents.INMediaItemResolutionResult{
    /**
     * @paramLabel with
     */
    static successes(_with: Intents.INMediaItem[]): Intents.INPlayMediaMediaItemResolutionResult[];
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INPlayMediaMediaItemUnsupportedReason): INPlayMediaMediaItemResolutionResult;
    /**
     * @paramLabel mediaItemResolutionResult
     */
    constructor(mediaItemResolutionResult: Intents.INMediaItemResolutionResult);
}