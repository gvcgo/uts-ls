import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INMediaItemResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INMediaItem): INMediaItemResolutionResult;
    /**
     * @paramLabel with
     */
    static successes(_with: Intents.INMediaItem[]): Intents.INMediaItemResolutionResult[];
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INMediaItem[]): INMediaItemResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INMediaItem): INMediaItemResolutionResult;
}