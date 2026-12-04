import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INTaskStatusResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INTaskStatus): INTaskStatusResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INTaskStatus): INTaskStatusResolutionResult;
}