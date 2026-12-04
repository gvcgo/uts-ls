import * as Intents from 'Intents';

export interface INSearchForNotebookItemsIntentHandling<INSearchForNotebookItemsIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSearchForNotebookItemsIntentHandling>(intent: Intents.INSearchForNotebookItemsIntent, completion: (param0: (Intents.INSearchForNotebookItemsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSearchForNotebookItemsIntentHandling>(intent: Intents.INSearchForNotebookItemsIntent): Intents.INSearchForNotebookItemsIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSearchForNotebookItemsIntentHandling>(intent: Intents.INSearchForNotebookItemsIntent, completion: (param0: (Intents.INSearchForNotebookItemsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSearchForNotebookItemsIntentHandling>(intent: Intents.INSearchForNotebookItemsIntent): Intents.INSearchForNotebookItemsIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTitle<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTitle<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveContent<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveContent<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveItemType<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INNotebookItemTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveItemType<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INNotebookItemTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveStatus<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INTaskStatusResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveStatus<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INTaskStatusResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveLocation<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INPlacemarkResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveLocation<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INPlacemarkResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveLocationSearchType<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INLocationSearchTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveLocationSearchType<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INLocationSearchTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDateTime<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDateTime<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDateSearchType<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INDateSearchTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDateSearchType<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INDateSearchTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTemporalEventTriggerTypes<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INTemporalEventTriggerTypeOptionsResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTemporalEventTriggerTypes<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INTemporalEventTriggerTypeOptionsResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTaskPriority<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent, _with: (param0: (Intents.INTaskPriorityResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTaskPriority<INSearchForNotebookItemsIntentHandling>(_for: Intents.INSearchForNotebookItemsIntent): Intents.INTaskPriorityResolutionResult;
}