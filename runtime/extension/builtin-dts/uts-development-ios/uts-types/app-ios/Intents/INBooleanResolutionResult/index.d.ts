import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INBooleanResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Swift.Bool): INBooleanResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Swift.Bool): INBooleanResolutionResult;
}