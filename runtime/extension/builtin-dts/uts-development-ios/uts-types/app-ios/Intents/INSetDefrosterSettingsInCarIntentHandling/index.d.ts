import * as Intents from 'Intents';

export interface INSetDefrosterSettingsInCarIntentHandling<INSetDefrosterSettingsInCarIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSetDefrosterSettingsInCarIntentHandling>(intent: Intents.INSetDefrosterSettingsInCarIntent, completion: (param0: (Intents.INSetDefrosterSettingsInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSetDefrosterSettingsInCarIntentHandling>(intent: Intents.INSetDefrosterSettingsInCarIntent): Intents.INSetDefrosterSettingsInCarIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSetDefrosterSettingsInCarIntentHandling>(intent: Intents.INSetDefrosterSettingsInCarIntent, completion: (param0: (Intents.INSetDefrosterSettingsInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSetDefrosterSettingsInCarIntentHandling>(intent: Intents.INSetDefrosterSettingsInCarIntent): Intents.INSetDefrosterSettingsInCarIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveEnable<INSetDefrosterSettingsInCarIntentHandling>(_for: Intents.INSetDefrosterSettingsInCarIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveEnable<INSetDefrosterSettingsInCarIntentHandling>(_for: Intents.INSetDefrosterSettingsInCarIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDefroster<INSetDefrosterSettingsInCarIntentHandling>(_for: Intents.INSetDefrosterSettingsInCarIntent, _with: (param0: (Intents.INCarDefrosterResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDefroster<INSetDefrosterSettingsInCarIntentHandling>(_for: Intents.INSetDefrosterSettingsInCarIntent): Intents.INCarDefrosterResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCarName<INSetDefrosterSettingsInCarIntentHandling>(_for: Intents.INSetDefrosterSettingsInCarIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCarName<INSetDefrosterSettingsInCarIntentHandling>(_for: Intents.INSetDefrosterSettingsInCarIntent): Intents.INSpeakableStringResolutionResult;
}