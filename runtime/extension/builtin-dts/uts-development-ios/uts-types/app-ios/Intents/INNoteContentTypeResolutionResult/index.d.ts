import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INNoteContentTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INNoteContentType): INNoteContentTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INNoteContentType): INNoteContentTypeResolutionResult;
}