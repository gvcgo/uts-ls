import * as Intents from 'Intents';

export interface INSearchForBillsIntentHandling<INSearchForBillsIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSearchForBillsIntentHandling>(intent: Intents.INSearchForBillsIntent, completion: (param0: (Intents.INSearchForBillsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSearchForBillsIntentHandling>(intent: Intents.INSearchForBillsIntent): Intents.INSearchForBillsIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSearchForBillsIntentHandling>(intent: Intents.INSearchForBillsIntent, completion: (param0: (Intents.INSearchForBillsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSearchForBillsIntentHandling>(intent: Intents.INSearchForBillsIntent): Intents.INSearchForBillsIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveBillPayee<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent, _with: (param0: (Intents.INBillPayeeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveBillPayee<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent): Intents.INBillPayeeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePaymentDateRange<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePaymentDateRange<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent): Intents.INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveBillType<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent, _with: (param0: (Intents.INBillTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveBillType<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent): Intents.INBillTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveStatus<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent, _with: (param0: (Intents.INPaymentStatusResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveStatus<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent): Intents.INPaymentStatusResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDueDateRange<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDueDateRange<INSearchForBillsIntentHandling>(_for: Intents.INSearchForBillsIntent): Intents.INDateComponentsRangeResolutionResult;
}