import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INDateComponentsRangeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INDateComponentsRange): INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INDateComponentsRange[]): INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INDateComponentsRange): INDateComponentsRangeResolutionResult;
}