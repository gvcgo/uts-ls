import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INCreateNoteIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INCreateNoteIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INCreateNoteIntentResponseCode
    createdNote: Intents.INNote
}