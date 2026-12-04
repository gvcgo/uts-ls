import * as Intents from 'Intents';

export interface INCreateNoteIntentHandling<INCreateNoteIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INCreateNoteIntentHandling>(intent: Intents.INCreateNoteIntent, completion: (param0: (Intents.INCreateNoteIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INCreateNoteIntentHandling>(intent: Intents.INCreateNoteIntent): Intents.INCreateNoteIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INCreateNoteIntentHandling>(intent: Intents.INCreateNoteIntent, completion: (param0: (Intents.INCreateNoteIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INCreateNoteIntentHandling>(intent: Intents.INCreateNoteIntent): Intents.INCreateNoteIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTitle<INCreateNoteIntentHandling>(_for: Intents.INCreateNoteIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTitle<INCreateNoteIntentHandling>(_for: Intents.INCreateNoteIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveContent<INCreateNoteIntentHandling>(_for: Intents.INCreateNoteIntent, _with: (param0: (Intents.INNoteContentResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveContent<INCreateNoteIntentHandling>(_for: Intents.INCreateNoteIntent): Intents.INNoteContentResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveGroupName<INCreateNoteIntentHandling>(_for: Intents.INCreateNoteIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveGroupName<INCreateNoteIntentHandling>(_for: Intents.INCreateNoteIntent): Intents.INSpeakableStringResolutionResult;
}