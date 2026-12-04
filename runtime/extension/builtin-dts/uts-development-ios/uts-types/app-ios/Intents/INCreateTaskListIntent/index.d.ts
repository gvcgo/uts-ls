import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCreateTaskListIntent extends Intents.INIntent{
    /**
     * @paramLabel title
     * @paramLabel taskTitles
     * @paramLabel groupName
     */
    constructor(title: Intents.INSpeakableString, taskTitles: Intents.INSpeakableString[], groupName: Intents.INSpeakableString);
    title: Intents.INSpeakableString
    taskTitles: Intents.INSpeakableString[]
    groupName: Intents.INSpeakableString
    constructor();
}