import * as Intents from 'Intents';

export interface INTransferMoneyIntentHandling<INTransferMoneyIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INTransferMoneyIntentHandling>(intent: Intents.INTransferMoneyIntent, completion: (param0: (Intents.INTransferMoneyIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INTransferMoneyIntentHandling>(intent: Intents.INTransferMoneyIntent): Intents.INTransferMoneyIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INTransferMoneyIntentHandling>(intent: Intents.INTransferMoneyIntent, completion: (param0: (Intents.INTransferMoneyIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INTransferMoneyIntentHandling>(intent: Intents.INTransferMoneyIntent): Intents.INTransferMoneyIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveFromAccount<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent, _with: (param0: (Intents.INPaymentAccountResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveFromAccount<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent): Intents.INPaymentAccountResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveToAccount<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent, _with: (param0: (Intents.INPaymentAccountResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveToAccount<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent): Intents.INPaymentAccountResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTransactionAmount<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent, _with: (param0: (Intents.INPaymentAmountResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTransactionAmount<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent): Intents.INPaymentAmountResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTransactionScheduledDate<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTransactionScheduledDate<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent): Intents.INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTransactionNote<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTransactionNote<INTransferMoneyIntentHandling>(_for: Intents.INTransferMoneyIntent): Intents.INStringResolutionResult;
}