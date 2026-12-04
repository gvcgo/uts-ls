import * as Intents from 'Intents';

export interface INSendMessageIntentHandling<INSendMessageIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSendMessageIntentHandling>(intent: Intents.INSendMessageIntent, completion: (param0: (Intents.INSendMessageIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSendMessageIntentHandling>(intent: Intents.INSendMessageIntent): Intents.INSendMessageIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSendMessageIntentHandling>(intent: Intents.INSendMessageIntent, completion: (param0: (Intents.INSendMessageIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSendMessageIntentHandling>(intent: Intents.INSendMessageIntent): Intents.INSendMessageIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRecipients<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent, _with: (param0: (Intents.INPersonResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRecipients<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent, _with: (param0: (Intents.INSendMessageRecipientResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRecipients<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent): Intents.INSendMessageRecipientResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveGroupName<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveOutgoingMessageType<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent, _with: (param0: (Intents.INOutgoingMessageTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveOutgoingMessageType<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent): Intents.INOutgoingMessageTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveContent<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveContent<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent): Intents.INStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveSpeakableGroupName<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveSpeakableGroupName<INSendMessageIntentHandling>(_for: Intents.INSendMessageIntent): Intents.INSpeakableStringResolutionResult;
}