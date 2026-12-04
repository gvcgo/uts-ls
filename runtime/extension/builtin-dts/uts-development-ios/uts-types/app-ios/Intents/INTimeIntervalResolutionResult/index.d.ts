import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INTimeIntervalResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Swift.Double): INTimeIntervalResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Swift.Double): INTimeIntervalResolutionResult;
}