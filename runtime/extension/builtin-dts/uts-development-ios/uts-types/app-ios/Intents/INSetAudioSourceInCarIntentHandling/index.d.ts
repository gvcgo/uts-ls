import * as Intents from 'Intents';

export interface INSetAudioSourceInCarIntentHandling<INSetAudioSourceInCarIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSetAudioSourceInCarIntentHandling>(intent: Intents.INSetAudioSourceInCarIntent, completion: (param0: (Intents.INSetAudioSourceInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSetAudioSourceInCarIntentHandling>(intent: Intents.INSetAudioSourceInCarIntent): Intents.INSetAudioSourceInCarIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSetAudioSourceInCarIntentHandling>(intent: Intents.INSetAudioSourceInCarIntent, completion: (param0: (Intents.INSetAudioSourceInCarIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSetAudioSourceInCarIntentHandling>(intent: Intents.INSetAudioSourceInCarIntent): Intents.INSetAudioSourceInCarIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveAudioSource<INSetAudioSourceInCarIntentHandling>(_for: Intents.INSetAudioSourceInCarIntent, _with: (param0: (Intents.INCarAudioSourceResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveAudioSource<INSetAudioSourceInCarIntentHandling>(_for: Intents.INSetAudioSourceInCarIntent): Intents.INCarAudioSourceResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRelativeAudioSourceReference<INSetAudioSourceInCarIntentHandling>(_for: Intents.INSetAudioSourceInCarIntent, _with: (param0: (Intents.INRelativeReferenceResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRelativeAudioSourceReference<INSetAudioSourceInCarIntentHandling>(_for: Intents.INSetAudioSourceInCarIntent): Intents.INRelativeReferenceResolutionResult;
}