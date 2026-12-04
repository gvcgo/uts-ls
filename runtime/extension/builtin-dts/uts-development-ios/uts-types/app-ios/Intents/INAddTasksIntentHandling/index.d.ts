import * as Intents from 'Intents';

export interface INAddTasksIntentHandling<INAddTasksIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INAddTasksIntentHandling>(intent: Intents.INAddTasksIntent, completion: (param0: (Intents.INAddTasksIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INAddTasksIntentHandling>(intent: Intents.INAddTasksIntent): Intents.INAddTasksIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INAddTasksIntentHandling>(intent: Intents.INAddTasksIntent, completion: (param0: (Intents.INAddTasksIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INAddTasksIntentHandling>(intent: Intents.INAddTasksIntent): Intents.INAddTasksIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTargetTaskList<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent, _with: (param0: (Intents.INTaskListResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTargetTaskList<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent): Intents.INTaskListResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTargetTaskList<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent, _with: (param0: (Intents.INAddTasksTargetTaskListResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTargetTaskList<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent): Intents.INAddTasksTargetTaskListResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTaskTitles<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTaskTitles<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent): Intents.INSpeakableStringResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveSpatialEventTrigger<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent, _with: (param0: (Intents.INSpatialEventTriggerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveSpatialEventTrigger<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent): Intents.INSpatialEventTriggerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTemporalEventTrigger<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent, _with: (param0: (Intents.INTemporalEventTriggerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTemporalEventTrigger<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent): Intents.INTemporalEventTriggerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTemporalEventTrigger<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent, _with: (param0: (Intents.INAddTasksTemporalEventTriggerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTemporalEventTrigger<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent): Intents.INAddTasksTemporalEventTriggerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePriority<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent, _with: (param0: (Intents.INTaskPriorityResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePriority<INAddTasksIntentHandling>(_for: Intents.INAddTasksIntent): Intents.INTaskPriorityResolutionResult;
}