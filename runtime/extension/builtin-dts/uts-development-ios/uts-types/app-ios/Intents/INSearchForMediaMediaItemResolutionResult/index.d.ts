import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSearchForMediaMediaItemResolutionResult extends Intents.INMediaItemResolutionResult{
    /**
     * @paramLabel with
     */
    static successes(_with: Intents.INMediaItem[]): Intents.INSearchForMediaMediaItemResolutionResult[];
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INSearchForMediaMediaItemUnsupportedReason): INSearchForMediaMediaItemResolutionResult;
    /**
     * @paramLabel mediaItemResolutionResult
     */
    constructor(mediaItemResolutionResult: Intents.INMediaItemResolutionResult);
}