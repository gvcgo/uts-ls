import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INUpdateMediaAffinityMediaItemResolutionResult extends Intents.INMediaItemResolutionResult{
    /**
     * @paramLabel with
     */
    static successes(_with: Intents.INMediaItem[]): Intents.INUpdateMediaAffinityMediaItemResolutionResult[];
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INUpdateMediaAffinityMediaItemUnsupportedReason): INUpdateMediaAffinityMediaItemResolutionResult;
    /**
     * @paramLabel mediaItemResolutionResult
     */
    constructor(mediaItemResolutionResult: Intents.INMediaItemResolutionResult);
}