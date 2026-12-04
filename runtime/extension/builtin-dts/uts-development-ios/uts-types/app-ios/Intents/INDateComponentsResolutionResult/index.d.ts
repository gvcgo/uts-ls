import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';

export class INDateComponentsResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Foundation.DateComponents): INDateComponentsResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Foundation.DateComponents[]): INDateComponentsResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Foundation.DateComponents): INDateComponentsResolutionResult;
}