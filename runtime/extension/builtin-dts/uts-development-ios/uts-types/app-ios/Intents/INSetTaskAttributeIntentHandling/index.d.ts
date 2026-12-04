import * as Intents from 'Intents';

export interface INSetTaskAttributeIntentHandling<INSetTaskAttributeIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSetTaskAttributeIntentHandling>(intent: Intents.INSetTaskAttributeIntent, completion: (param0: (Intents.INSetTaskAttributeIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSetTaskAttributeIntentHandling>(intent: Intents.INSetTaskAttributeIntent): Intents.INSetTaskAttributeIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSetTaskAttributeIntentHandling>(intent: Intents.INSetTaskAttributeIntent, completion: (param0: (Intents.INSetTaskAttributeIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSetTaskAttributeIntentHandling>(intent: Intents.INSetTaskAttributeIntent): Intents.INSetTaskAttributeIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTargetTask<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent, _with: (param0: (Intents.INTaskResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTargetTask<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent): Intents.INTaskResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTaskTitle<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTaskTitle<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveStatus<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent, _with: (param0: (Intents.INTaskStatusResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveStatus<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent): Intents.INTaskStatusResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePriority<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent, _with: (param0: (Intents.INTaskPriorityResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePriority<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent): Intents.INTaskPriorityResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveSpatialEventTrigger<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent, _with: (param0: (Intents.INSpatialEventTriggerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveSpatialEventTrigger<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent): Intents.INSpatialEventTriggerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTemporalEventTrigger<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent, _with: (param0: (Intents.INTemporalEventTriggerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTemporalEventTrigger<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent): Intents.INTemporalEventTriggerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTemporalEventTrigger<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent, _with: (param0: (Intents.INSetTaskAttributeTemporalEventTriggerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTemporalEventTrigger<INSetTaskAttributeIntentHandling>(_for: Intents.INSetTaskAttributeIntent): Intents.INSetTaskAttributeTemporalEventTriggerResolutionResult;
}