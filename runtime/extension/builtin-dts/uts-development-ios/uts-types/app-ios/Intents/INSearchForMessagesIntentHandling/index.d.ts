import * as Intents from 'Intents';

export interface INSearchForMessagesIntentHandling<INSearchForMessagesIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSearchForMessagesIntentHandling>(intent: Intents.INSearchForMessagesIntent, completion: (param0: (Intents.INSearchForMessagesIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSearchForMessagesIntentHandling>(intent: Intents.INSearchForMessagesIntent): Intents.INSearchForMessagesIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSearchForMessagesIntentHandling>(intent: Intents.INSearchForMessagesIntent, completion: (param0: (Intents.INSearchForMessagesIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSearchForMessagesIntentHandling>(intent: Intents.INSearchForMessagesIntent): Intents.INSearchForMessagesIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRecipients<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent, _with: (param0: (Intents.INPersonResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRecipients<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent): Intents.INPersonResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveSenders<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent, _with: (param0: (Intents.INPersonResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveSenders<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent): Intents.INPersonResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveAttributes<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent, _with: (param0: (Intents.INMessageAttributeOptionsResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveAttributes<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent): Intents.INMessageAttributeOptionsResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDateTimeRange<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDateTimeRange<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent): Intents.INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveGroupNames<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent, _with: (param0: (Intents.INStringResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveSpeakableGroupNames<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveSpeakableGroupNames<INSearchForMessagesIntentHandling>(_for: Intents.INSearchForMessagesIntent): Intents.INSpeakableStringResolutionResult[];
}