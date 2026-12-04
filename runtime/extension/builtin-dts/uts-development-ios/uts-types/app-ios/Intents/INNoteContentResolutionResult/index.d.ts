import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INNoteContentResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INNoteContent): INNoteContentResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INNoteContent[]): INNoteContentResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INNoteContent): INNoteContentResolutionResult;
}