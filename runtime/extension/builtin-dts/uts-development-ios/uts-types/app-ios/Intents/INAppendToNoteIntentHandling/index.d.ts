import * as Intents from 'Intents';

export interface INAppendToNoteIntentHandling<INAppendToNoteIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INAppendToNoteIntentHandling>(intent: Intents.INAppendToNoteIntent, completion: (param0: (Intents.INAppendToNoteIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INAppendToNoteIntentHandling>(intent: Intents.INAppendToNoteIntent): Intents.INAppendToNoteIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INAppendToNoteIntentHandling>(intent: Intents.INAppendToNoteIntent, completion: (param0: (Intents.INAppendToNoteIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INAppendToNoteIntentHandling>(intent: Intents.INAppendToNoteIntent): Intents.INAppendToNoteIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTargetNote<INAppendToNoteIntentHandling>(_for: Intents.INAppendToNoteIntent, _with: (param0: (Intents.INNoteResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTargetNote<INAppendToNoteIntentHandling>(_for: Intents.INAppendToNoteIntent): Intents.INNoteResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveContent<INAppendToNoteIntentHandling>(_for: Intents.INAppendToNoteIntent, _with: (param0: (Intents.INNoteContentResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveContent<INAppendToNoteIntentHandling>(_for: Intents.INAppendToNoteIntent): Intents.INNoteContentResolutionResult;
}