import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INStringResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Swift.String): INStringResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Swift.String[]): INStringResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Swift.String): INStringResolutionResult;
}