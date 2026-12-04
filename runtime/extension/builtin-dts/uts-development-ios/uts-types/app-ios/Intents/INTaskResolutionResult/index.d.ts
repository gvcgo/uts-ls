import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INTaskResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INTask): INTaskResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INTask[]): INTaskResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INTask): INTaskResolutionResult;
}