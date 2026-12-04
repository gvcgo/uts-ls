import * as Intents from 'Intents';

export interface INStartCallIntentHandling<INStartCallIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INStartCallIntentHandling>(intent: Intents.INStartCallIntent, completion: (param0: (Intents.INStartCallIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INStartCallIntentHandling>(intent: Intents.INStartCallIntent): Intents.INStartCallIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INStartCallIntentHandling>(intent: Intents.INStartCallIntent, completion: (param0: (Intents.INStartCallIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INStartCallIntentHandling>(intent: Intents.INStartCallIntent): Intents.INStartCallIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCallRecordToCallBack<INStartCallIntentHandling>(_for: Intents.INStartCallIntent, _with: (param0: (Intents.INCallRecordResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCallRecordToCallBack<INStartCallIntentHandling>(_for: Intents.INStartCallIntent): Intents.INCallRecordResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDestinationType<INStartCallIntentHandling>(_for: Intents.INStartCallIntent, _with: (param0: (Intents.INCallDestinationTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDestinationType<INStartCallIntentHandling>(_for: Intents.INStartCallIntent): Intents.INCallDestinationTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveContacts<INStartCallIntentHandling>(_for: Intents.INStartCallIntent, _with: (param0: (Intents.INStartCallContactResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveContacts<INStartCallIntentHandling>(_for: Intents.INStartCallIntent): Intents.INStartCallContactResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCallCapability<INStartCallIntentHandling>(_for: Intents.INStartCallIntent, _with: (param0: (Intents.INStartCallCallCapabilityResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCallCapability<INStartCallIntentHandling>(_for: Intents.INStartCallIntent): Intents.INStartCallCallCapabilityResolutionResult;
}