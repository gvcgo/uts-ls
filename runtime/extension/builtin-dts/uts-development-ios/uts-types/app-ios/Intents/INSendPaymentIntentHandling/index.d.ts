import * as Intents from 'Intents';

export interface INSendPaymentIntentHandling<INSendPaymentIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSendPaymentIntentHandling>(intent: Intents.INSendPaymentIntent, completion: (param0: (Intents.INSendPaymentIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSendPaymentIntentHandling>(intent: Intents.INSendPaymentIntent): Intents.INSendPaymentIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSendPaymentIntentHandling>(intent: Intents.INSendPaymentIntent, completion: (param0: (Intents.INSendPaymentIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSendPaymentIntentHandling>(intent: Intents.INSendPaymentIntent): Intents.INSendPaymentIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePayee<INSendPaymentIntentHandling>(_for: Intents.INSendPaymentIntent, _with: (param0: (Intents.INPersonResolutionResult))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePayee<INSendPaymentIntentHandling>(_for: Intents.INSendPaymentIntent, _with: (param0: (Intents.INSendPaymentPayeeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePayee<INSendPaymentIntentHandling>(_for: Intents.INSendPaymentIntent): Intents.INSendPaymentPayeeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCurrencyAmount<INSendPaymentIntentHandling>(_for: Intents.INSendPaymentIntent, _with: (param0: (Intents.INCurrencyAmountResolutionResult))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCurrencyAmount<INSendPaymentIntentHandling>(_for: Intents.INSendPaymentIntent, _with: (param0: (Intents.INSendPaymentCurrencyAmountResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCurrencyAmount<INSendPaymentIntentHandling>(_for: Intents.INSendPaymentIntent): Intents.INSendPaymentCurrencyAmountResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveNote<INSendPaymentIntentHandling>(_for: Intents.INSendPaymentIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveNote<INSendPaymentIntentHandling>(_for: Intents.INSendPaymentIntent): Intents.INStringResolutionResult;
}