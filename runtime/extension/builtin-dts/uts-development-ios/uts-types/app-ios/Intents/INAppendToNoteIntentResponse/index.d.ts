import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INAppendToNoteIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INAppendToNoteIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INAppendToNoteIntentResponseCode
    note: Intents.INNote
}