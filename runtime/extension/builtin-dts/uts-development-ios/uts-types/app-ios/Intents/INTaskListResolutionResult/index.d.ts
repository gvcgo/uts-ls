import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INTaskListResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INTaskList): INTaskListResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INTaskList[]): INTaskListResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INTaskList): INTaskListResolutionResult;
}