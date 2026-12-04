import * as Intents from 'Intents';

export interface INSetSeatSettingsInCarIntentHandling<INSetSeatSettingsInCarIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSetSeatSettingsInCarIntentHandling>(intent: Intents.INSetSeatSettingsInCarIntent, completion: (param0: (Intents.INSetSeatSettingsInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSetSeatSettingsInCarIntentHandling>(intent: Intents.INSetSeatSettingsInCarIntent): Intents.INSetSeatSettingsInCarIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSetSeatSettingsInCarIntentHandling>(intent: Intents.INSetSeatSettingsInCarIntent, completion: (param0: (Intents.INSetSeatSettingsInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSetSeatSettingsInCarIntentHandling>(intent: Intents.INSetSeatSettingsInCarIntent): Intents.INSetSeatSettingsInCarIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveEnableHeating<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveEnableHeating<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveEnableCooling<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveEnableCooling<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveEnableMassage<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveEnableMassage<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveSeat<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent, _with: (param0: (Intents.INCarSeatResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveSeat<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent): Intents.INCarSeatResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveLevel<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent, _with: (param0: (Intents.INIntegerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveLevel<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent): Intents.INIntegerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRelativeLevelSetting<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent, _with: (param0: (Intents.INRelativeSettingResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRelativeLevelSetting<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent): Intents.INRelativeSettingResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCarName<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCarName<INSetSeatSettingsInCarIntentHandling>(_for: Intents.INSetSeatSettingsInCarIntent): Intents.INSpeakableStringResolutionResult;
}