import * as Intents from 'Intents';

export interface INSetRadioStationIntentHandling<INSetRadioStationIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSetRadioStationIntentHandling>(intent: Intents.INSetRadioStationIntent, completion: (param0: (Intents.INSetRadioStationIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSetRadioStationIntentHandling>(intent: Intents.INSetRadioStationIntent): Intents.INSetRadioStationIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSetRadioStationIntentHandling>(intent: Intents.INSetRadioStationIntent, completion: (param0: (Intents.INSetRadioStationIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSetRadioStationIntentHandling>(intent: Intents.INSetRadioStationIntent): Intents.INSetRadioStationIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRadioType<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent, _with: (param0: (Intents.INRadioTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRadioType<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent): Intents.INRadioTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveFrequency<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent, _with: (param0: (Intents.INDoubleResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveFrequency<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent): Intents.INDoubleResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveStationName<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveStationName<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent): Intents.INStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveChannel<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveChannel<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent): Intents.INStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePresetNumber<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent, _with: (param0: (Intents.INIntegerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePresetNumber<INSetRadioStationIntentHandling>(_for: Intents.INSetRadioStationIntent): Intents.INIntegerResolutionResult;
}