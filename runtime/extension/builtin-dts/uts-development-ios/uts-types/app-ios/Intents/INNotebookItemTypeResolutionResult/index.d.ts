import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INNotebookItemTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INNotebookItemType): INNotebookItemTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INNotebookItemType): INNotebookItemTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INNotebookItemType[]): INNotebookItemTypeResolutionResult;
}