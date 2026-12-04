import * as Intents from 'Intents';

export interface INActivateCarSignalIntentHandling<INActivateCarSignalIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INActivateCarSignalIntentHandling>(intent: Intents.INActivateCarSignalIntent, completion: (param0: (Intents.INActivateCarSignalIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INActivateCarSignalIntentHandling>(intent: Intents.INActivateCarSignalIntent): Intents.INActivateCarSignalIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INActivateCarSignalIntentHandling>(intent: Intents.INActivateCarSignalIntent, completion: (param0: (Intents.INActivateCarSignalIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INActivateCarSignalIntentHandling>(intent: Intents.INActivateCarSignalIntent): Intents.INActivateCarSignalIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCarName<INActivateCarSignalIntentHandling>(_for: Intents.INActivateCarSignalIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCarName<INActivateCarSignalIntentHandling>(_for: Intents.INActivateCarSignalIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveSignals<INActivateCarSignalIntentHandling>(_for: Intents.INActivateCarSignalIntent, _with: (param0: (Intents.INCarSignalOptionsResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveSignals<INActivateCarSignalIntentHandling>(_for: Intents.INActivateCarSignalIntent): Intents.INCarSignalOptionsResolutionResult;
}