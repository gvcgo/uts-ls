import * as Intents from 'Intents';

export interface INSearchCallHistoryIntentHandling<INSearchCallHistoryIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSearchCallHistoryIntentHandling>(intent: Intents.INSearchCallHistoryIntent, completion: (param0: (Intents.INSearchCallHistoryIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSearchCallHistoryIntentHandling>(intent: Intents.INSearchCallHistoryIntent): Intents.INSearchCallHistoryIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSearchCallHistoryIntentHandling>(intent: Intents.INSearchCallHistoryIntent, completion: (param0: (Intents.INSearchCallHistoryIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSearchCallHistoryIntentHandling>(intent: Intents.INSearchCallHistoryIntent): Intents.INSearchCallHistoryIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCallType<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent, _with: (param0: (Intents.INCallRecordTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCallType<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent): Intents.INCallRecordTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDateCreated<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDateCreated<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent): Intents.INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRecipient<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent, _with: (param0: (Intents.INPersonResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRecipient<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent): Intents.INPersonResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCallTypes<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent, _with: (param0: (Intents.INCallRecordTypeOptionsResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCallTypes<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent): Intents.INCallRecordTypeOptionsResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveUnseen<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveUnseen<INSearchCallHistoryIntentHandling>(_for: Intents.INSearchCallHistoryIntent): Intents.INBooleanResolutionResult;
}