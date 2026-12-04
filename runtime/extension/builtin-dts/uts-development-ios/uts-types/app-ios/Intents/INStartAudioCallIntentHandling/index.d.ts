import * as Intents from 'Intents';

export interface INStartAudioCallIntentHandling<INStartAudioCallIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INStartAudioCallIntentHandling>(intent: Intents.INStartAudioCallIntent, completion: (param0: (Intents.INStartAudioCallIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INStartAudioCallIntentHandling>(intent: Intents.INStartAudioCallIntent): Intents.INStartAudioCallIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INStartAudioCallIntentHandling>(intent: Intents.INStartAudioCallIntent, completion: (param0: (Intents.INStartAudioCallIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INStartAudioCallIntentHandling>(intent: Intents.INStartAudioCallIntent): Intents.INStartAudioCallIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDestinationType<INStartAudioCallIntentHandling>(_for: Intents.INStartAudioCallIntent, _with: (param0: (Intents.INCallDestinationTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDestinationType<INStartAudioCallIntentHandling>(_for: Intents.INStartAudioCallIntent): Intents.INCallDestinationTypeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveContacts<INStartAudioCallIntentHandling>(_for: Intents.INStartAudioCallIntent, _with: (param0: (Intents.INPersonResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveContacts<INStartAudioCallIntentHandling>(_for: Intents.INStartAudioCallIntent): Intents.INPersonResolutionResult[];
}