import * as Intents from 'Intents';

export interface INDeleteTasksIntentHandling<INDeleteTasksIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INDeleteTasksIntentHandling>(intent: Intents.INDeleteTasksIntent, completion: (param0: (Intents.INDeleteTasksIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INDeleteTasksIntentHandling>(intent: Intents.INDeleteTasksIntent): Intents.INDeleteTasksIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INDeleteTasksIntentHandling>(intent: Intents.INDeleteTasksIntent, completion: (param0: (Intents.INDeleteTasksIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INDeleteTasksIntentHandling>(intent: Intents.INDeleteTasksIntent): Intents.INDeleteTasksIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTaskList<INDeleteTasksIntentHandling>(_for: Intents.INDeleteTasksIntent, _with: (param0: (Intents.INDeleteTasksTaskListResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTaskList<INDeleteTasksIntentHandling>(_for: Intents.INDeleteTasksIntent): Intents.INDeleteTasksTaskListResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTasks<INDeleteTasksIntentHandling>(_for: Intents.INDeleteTasksIntent, _with: (param0: (Intents.INDeleteTasksTaskResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTasks<INDeleteTasksIntentHandling>(_for: Intents.INDeleteTasksIntent): Intents.INDeleteTasksTaskResolutionResult[];
}