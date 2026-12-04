import * as Intents from 'Intents';

export interface INSaveProfileInCarIntentHandling<INSaveProfileInCarIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSaveProfileInCarIntentHandling>(intent: Intents.INSaveProfileInCarIntent, completion: (param0: (Intents.INSaveProfileInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSaveProfileInCarIntentHandling>(intent: Intents.INSaveProfileInCarIntent): Intents.INSaveProfileInCarIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSaveProfileInCarIntentHandling>(intent: Intents.INSaveProfileInCarIntent, completion: (param0: (Intents.INSaveProfileInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSaveProfileInCarIntentHandling>(intent: Intents.INSaveProfileInCarIntent): Intents.INSaveProfileInCarIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveProfileNumber<INSaveProfileInCarIntentHandling>(_for: Intents.INSaveProfileInCarIntent, _with: (param0: (Intents.INIntegerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveProfileNumber<INSaveProfileInCarIntentHandling>(_for: Intents.INSaveProfileInCarIntent): Intents.INIntegerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveProfileName<INSaveProfileInCarIntentHandling>(_for: Intents.INSaveProfileInCarIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveProfileName<INSaveProfileInCarIntentHandling>(_for: Intents.INSaveProfileInCarIntent): Intents.INStringResolutionResult;
}