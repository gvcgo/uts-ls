import * as Intents from 'Intents';

export interface INCreateTaskListIntentHandling<INCreateTaskListIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INCreateTaskListIntentHandling>(intent: Intents.INCreateTaskListIntent, completion: (param0: (Intents.INCreateTaskListIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INCreateTaskListIntentHandling>(intent: Intents.INCreateTaskListIntent): Intents.INCreateTaskListIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INCreateTaskListIntentHandling>(intent: Intents.INCreateTaskListIntent, completion: (param0: (Intents.INCreateTaskListIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INCreateTaskListIntentHandling>(intent: Intents.INCreateTaskListIntent): Intents.INCreateTaskListIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTitle<INCreateTaskListIntentHandling>(_for: Intents.INCreateTaskListIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTitle<INCreateTaskListIntentHandling>(_for: Intents.INCreateTaskListIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTaskTitles<INCreateTaskListIntentHandling>(_for: Intents.INCreateTaskListIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTaskTitles<INCreateTaskListIntentHandling>(_for: Intents.INCreateTaskListIntent): Intents.INSpeakableStringResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveGroupName<INCreateTaskListIntentHandling>(_for: Intents.INCreateTaskListIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveGroupName<INCreateTaskListIntentHandling>(_for: Intents.INCreateTaskListIntent): Intents.INSpeakableStringResolutionResult;
}