import * as Intents from 'Intents';

export interface INSetClimateSettingsInCarIntentHandling<INSetClimateSettingsInCarIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSetClimateSettingsInCarIntentHandling>(intent: Intents.INSetClimateSettingsInCarIntent, completion: (param0: (Intents.INSetClimateSettingsInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSetClimateSettingsInCarIntentHandling>(intent: Intents.INSetClimateSettingsInCarIntent): Intents.INSetClimateSettingsInCarIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSetClimateSettingsInCarIntentHandling>(intent: Intents.INSetClimateSettingsInCarIntent, completion: (param0: (Intents.INSetClimateSettingsInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSetClimateSettingsInCarIntentHandling>(intent: Intents.INSetClimateSettingsInCarIntent): Intents.INSetClimateSettingsInCarIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveEnableFan<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveEnableFan<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveEnableAirConditioner<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveEnableAirConditioner<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveEnableClimateControl<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveEnableClimateControl<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveEnableAutoMode<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveEnableAutoMode<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveAirCirculationMode<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INCarAirCirculationModeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveAirCirculationMode<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INCarAirCirculationModeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveFanSpeedIndex<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INIntegerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveFanSpeedIndex<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INIntegerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveFanSpeedPercentage<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INDoubleResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveFanSpeedPercentage<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INDoubleResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRelativeFanSpeedSetting<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INRelativeSettingResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRelativeFanSpeedSetting<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INRelativeSettingResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveTemperature<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INTemperatureResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveTemperature<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INTemperatureResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRelativeTemperatureSetting<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INRelativeSettingResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRelativeTemperatureSetting<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INRelativeSettingResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveClimateZone<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INCarSeatResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveClimateZone<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INCarSeatResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCarName<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCarName<INSetClimateSettingsInCarIntentHandling>(_for: Intents.INSetClimateSettingsInCarIntent): Intents.INSpeakableStringResolutionResult;
}