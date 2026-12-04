import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INAppendToNoteIntent extends Intents.INIntent{
    /**
     * @paramLabel targetNote
     * @paramLabel content
     */
    constructor(targetNote: Intents.INNote, content: Intents.INNoteContent);
    targetNote: Intents.INNote
    content: Intents.INNoteContent
    constructor();
}