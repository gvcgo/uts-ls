import * as Intents from 'Intents';

export interface INSearchForAccountsIntentHandling<INSearchForAccountsIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSearchForAccountsIntentHandling>(intent: Intents.INSearchForAccountsIntent, completion: (param0: (Intents.INSearchForAccountsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSearchForAccountsIntentHandling>(intent: Intents.INSearchForAccountsIntent): Intents.INSearchForAccountsIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSearchForAccountsIntentHandling>(intent: Intents.INSearchForAccountsIntent, completion: (param0: (Intents.INSearchForAccountsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSearchForAccountsIntentHandling>(intent: Intents.INSearchForAccountsIntent): Intents.INSearchForAccountsIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveAccountNickname<INSearchForAccountsIntentHandling>(_for: Intents.INSearchForAccountsIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveAccountNickname<INSearchForAccountsIntentHandling>(_for: Intents.INSearchForAccountsIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveAccountType<INSearchForAccountsIntentHandling>(_for: Intents.INSearchForAccountsIntent, _with: (param0: (Intents.INAccountTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveAccountType<INSearchForAccountsIntentHandling>(_for: Intents.INSearchForAccountsIntent): Intents.INAccountTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveOrganizationName<INSearchForAccountsIntentHandling>(_for: Intents.INSearchForAccountsIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveOrganizationName<INSearchForAccountsIntentHandling>(_for: Intents.INSearchForAccountsIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRequestedBalanceType<INSearchForAccountsIntentHandling>(_for: Intents.INSearchForAccountsIntent, _with: (param0: (Intents.INBalanceTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRequestedBalanceType<INSearchForAccountsIntentHandling>(_for: Intents.INSearchForAccountsIntent): Intents.INBalanceTypeResolutionResult;
}