import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INNoteResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INNote): INNoteResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INNote[]): INNoteResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INNote): INNoteResolutionResult;
}