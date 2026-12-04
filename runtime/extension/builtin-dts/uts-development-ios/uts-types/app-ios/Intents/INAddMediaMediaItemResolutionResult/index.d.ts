import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INAddMediaMediaItemResolutionResult extends Intents.INMediaItemResolutionResult{
    /**
     * @paramLabel with
     */
    static successes(_with: Intents.INMediaItem[]): Intents.INAddMediaMediaItemResolutionResult[];
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INAddMediaMediaItemUnsupportedReason): INAddMediaMediaItemResolutionResult;
    /**
     * @paramLabel mediaItemResolutionResult
     */
    constructor(mediaItemResolutionResult: Intents.INMediaItemResolutionResult);
}