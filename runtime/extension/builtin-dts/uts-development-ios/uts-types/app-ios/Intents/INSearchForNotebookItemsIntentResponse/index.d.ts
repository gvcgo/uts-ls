import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSearchForNotebookItemsIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSearchForNotebookItemsIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSearchForNotebookItemsIntentResponseCode
    notes: Intents.INNote[]
    taskLists: Intents.INTaskList[]
    tasks: Intents.INTask[]
    sortType: Intents.INSortType
}