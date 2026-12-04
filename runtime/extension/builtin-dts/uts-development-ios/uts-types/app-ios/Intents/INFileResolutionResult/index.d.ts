import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INFileResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INFile): INFileResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INFile[]): INFileResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INFile): INFileResolutionResult;
}