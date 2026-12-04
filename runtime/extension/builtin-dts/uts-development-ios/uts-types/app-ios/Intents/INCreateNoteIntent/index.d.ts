import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCreateNoteIntent extends Intents.INIntent{
    /**
     * @paramLabel title
     * @paramLabel content
     * @paramLabel groupName
     */
    constructor(title: Intents.INSpeakableString, content: Intents.INNoteContent, groupName: Intents.INSpeakableString);
    title: Intents.INSpeakableString
    content: Intents.INNoteContent
    groupName: Intents.INSpeakableString
    constructor();
}