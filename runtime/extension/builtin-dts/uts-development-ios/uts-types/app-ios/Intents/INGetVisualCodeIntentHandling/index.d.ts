import * as Intents from 'Intents';

export interface INGetVisualCodeIntentHandling<INGetVisualCodeIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INGetVisualCodeIntentHandling>(intent: Intents.INGetVisualCodeIntent, completion: (param0: (Intents.INGetVisualCodeIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INGetVisualCodeIntentHandling>(intent: Intents.INGetVisualCodeIntent): Intents.INGetVisualCodeIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INGetVisualCodeIntentHandling>(intent: Intents.INGetVisualCodeIntent, completion: (param0: (Intents.INGetVisualCodeIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INGetVisualCodeIntentHandling>(intent: Intents.INGetVisualCodeIntent): Intents.INGetVisualCodeIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveVisualCodeType<INGetVisualCodeIntentHandling>(_for: Intents.INGetVisualCodeIntent, _with: (param0: (Intents.INVisualCodeTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveVisualCodeType<INGetVisualCodeIntentHandling>(_for: Intents.INGetVisualCodeIntent): Intents.INVisualCodeTypeResolutionResult;
}