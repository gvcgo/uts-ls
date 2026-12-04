import * as Intents from 'Intents';

export interface INSetProfileInCarIntentHandling<INSetProfileInCarIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSetProfileInCarIntentHandling>(intent: Intents.INSetProfileInCarIntent, completion: (param0: (Intents.INSetProfileInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSetProfileInCarIntentHandling>(intent: Intents.INSetProfileInCarIntent): Intents.INSetProfileInCarIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSetProfileInCarIntentHandling>(intent: Intents.INSetProfileInCarIntent, completion: (param0: (Intents.INSetProfileInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSetProfileInCarIntentHandling>(intent: Intents.INSetProfileInCarIntent): Intents.INSetProfileInCarIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveProfileNumber<INSetProfileInCarIntentHandling>(_for: Intents.INSetProfileInCarIntent, _with: (param0: (Intents.INIntegerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveProfileNumber<INSetProfileInCarIntentHandling>(_for: Intents.INSetProfileInCarIntent): Intents.INIntegerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveProfileName<INSetProfileInCarIntentHandling>(_for: Intents.INSetProfileInCarIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveProfileName<INSetProfileInCarIntentHandling>(_for: Intents.INSetProfileInCarIntent): Intents.INStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCarName<INSetProfileInCarIntentHandling>(_for: Intents.INSetProfileInCarIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCarName<INSetProfileInCarIntentHandling>(_for: Intents.INSetProfileInCarIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel forSetProfileInCar
     * @paramLabel with
     */
    resolveDefaultProfile<INSetProfileInCarIntentHandling>(forSetProfileInCar: Intents.INSetProfileInCarIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
}