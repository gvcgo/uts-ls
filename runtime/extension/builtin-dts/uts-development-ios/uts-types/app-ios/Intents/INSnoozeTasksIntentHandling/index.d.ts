import * as Intents from 'Intents';

export interface INSnoozeTasksIntentHandling<INSnoozeTasksIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSnoozeTasksIntentHandling>(intent: Intents.INSnoozeTasksIntent, completion: (param0: (Intents.INSnoozeTasksIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSnoozeTasksIntentHandling>(intent: Intents.INSnoozeTasksIntent): Intents.INSnoozeTasksIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSnoozeTasksIntentHandling>(intent: Intents.INSnoozeTasksIntent, completion: (param0: (Intents.INSnoozeTasksIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSnoozeTasksIntentHandling>(intent: Intents.INSnoozeTasksIntent): Intents.INSnoozeTasksIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTasks<INSnoozeTasksIntentHandling>(_for: Intents.INSnoozeTasksIntent, _with: (param0: (Intents.INSnoozeTasksTaskResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTasks<INSnoozeTasksIntentHandling>(_for: Intents.INSnoozeTasksIntent): Intents.INSnoozeTasksTaskResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveNextTriggerTime<INSnoozeTasksIntentHandling>(_for: Intents.INSnoozeTasksIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveNextTriggerTime<INSnoozeTasksIntentHandling>(_for: Intents.INSnoozeTasksIntent): Intents.INDateComponentsRangeResolutionResult;
}