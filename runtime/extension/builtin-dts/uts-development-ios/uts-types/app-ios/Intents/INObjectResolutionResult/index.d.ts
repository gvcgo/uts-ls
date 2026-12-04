import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INObjectResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INObject): INObjectResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INObject[]): INObjectResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INObject): INObjectResolutionResult;
}