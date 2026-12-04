import * as Intents from 'Intents';

export interface INRequestPaymentIntentHandling<INRequestPaymentIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INRequestPaymentIntentHandling>(intent: Intents.INRequestPaymentIntent, completion: (param0: (Intents.INRequestPaymentIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INRequestPaymentIntentHandling>(intent: Intents.INRequestPaymentIntent): Intents.INRequestPaymentIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INRequestPaymentIntentHandling>(intent: Intents.INRequestPaymentIntent, completion: (param0: (Intents.INRequestPaymentIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INRequestPaymentIntentHandling>(intent: Intents.INRequestPaymentIntent): Intents.INRequestPaymentIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePayer<INRequestPaymentIntentHandling>(_for: Intents.INRequestPaymentIntent, _with: (param0: (Intents.INPersonResolutionResult))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePayer<INRequestPaymentIntentHandling>(_for: Intents.INRequestPaymentIntent, _with: (param0: (Intents.INRequestPaymentPayerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePayer<INRequestPaymentIntentHandling>(_for: Intents.INRequestPaymentIntent): Intents.INRequestPaymentPayerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCurrencyAmount<INRequestPaymentIntentHandling>(_for: Intents.INRequestPaymentIntent, _with: (param0: (Intents.INCurrencyAmountResolutionResult))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCurrencyAmount<INRequestPaymentIntentHandling>(_for: Intents.INRequestPaymentIntent, _with: (param0: (Intents.INRequestPaymentCurrencyAmountResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCurrencyAmount<INRequestPaymentIntentHandling>(_for: Intents.INRequestPaymentIntent): Intents.INRequestPaymentCurrencyAmountResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveNote<INRequestPaymentIntentHandling>(_for: Intents.INRequestPaymentIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveNote<INRequestPaymentIntentHandling>(_for: Intents.INRequestPaymentIntent): Intents.INStringResolutionResult;
}