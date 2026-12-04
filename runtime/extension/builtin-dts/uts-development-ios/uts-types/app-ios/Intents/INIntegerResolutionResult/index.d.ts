import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INIntegerResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Swift.Int): INIntegerResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Swift.Int): INIntegerResolutionResult;
}