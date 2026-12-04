import * as Intents from 'Intents';

export interface INPayBillIntentHandling<INPayBillIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INPayBillIntentHandling>(intent: Intents.INPayBillIntent, completion: (param0: (Intents.INPayBillIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INPayBillIntentHandling>(intent: Intents.INPayBillIntent): Intents.INPayBillIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INPayBillIntentHandling>(intent: Intents.INPayBillIntent, completion: (param0: (Intents.INPayBillIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INPayBillIntentHandling>(intent: Intents.INPayBillIntent): Intents.INPayBillIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveBillPayee<INPayBillIntentHandling>(_for: Intents.INPayBillIntent, _with: (param0: (Intents.INBillPayeeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveBillPayee<INPayBillIntentHandling>(_for: Intents.INPayBillIntent): Intents.INBillPayeeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveFromAccount<INPayBillIntentHandling>(_for: Intents.INPayBillIntent, _with: (param0: (Intents.INPaymentAccountResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveFromAccount<INPayBillIntentHandling>(_for: Intents.INPayBillIntent): Intents.INPaymentAccountResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTransactionAmount<INPayBillIntentHandling>(_for: Intents.INPayBillIntent, _with: (param0: (Intents.INPaymentAmountResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTransactionAmount<INPayBillIntentHandling>(_for: Intents.INPayBillIntent): Intents.INPaymentAmountResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTransactionScheduledDate<INPayBillIntentHandling>(_for: Intents.INPayBillIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTransactionScheduledDate<INPayBillIntentHandling>(_for: Intents.INPayBillIntent): Intents.INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTransactionNote<INPayBillIntentHandling>(_for: Intents.INPayBillIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTransactionNote<INPayBillIntentHandling>(_for: Intents.INPayBillIntent): Intents.INStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveBillType<INPayBillIntentHandling>(_for: Intents.INPayBillIntent, _with: (param0: (Intents.INBillTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveBillType<INPayBillIntentHandling>(_for: Intents.INPayBillIntent): Intents.INBillTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDueDate<INPayBillIntentHandling>(_for: Intents.INPayBillIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDueDate<INPayBillIntentHandling>(_for: Intents.INPayBillIntent): Intents.INDateComponentsRangeResolutionResult;
}