import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INTaskPriorityResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INTaskPriority): INTaskPriorityResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INTaskPriority): INTaskPriorityResolutionResult;
}