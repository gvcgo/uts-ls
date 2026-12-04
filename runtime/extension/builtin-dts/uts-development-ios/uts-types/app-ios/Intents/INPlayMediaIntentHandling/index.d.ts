import * as Intents from 'Intents';

export interface INPlayMediaIntentHandling<INPlayMediaIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INPlayMediaIntentHandling>(intent: Intents.INPlayMediaIntent, completion: (param0: (Intents.INPlayMediaIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INPlayMediaIntentHandling>(intent: Intents.INPlayMediaIntent): Intents.INPlayMediaIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INPlayMediaIntentHandling>(intent: Intents.INPlayMediaIntent, completion: (param0: (Intents.INPlayMediaIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INPlayMediaIntentHandling>(intent: Intents.INPlayMediaIntent): Intents.INPlayMediaIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveMediaItems<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent, _with: (param0: (Intents.INPlayMediaMediaItemResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveMediaItems<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent): Intents.INPlayMediaMediaItemResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePlayShuffled<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePlayShuffled<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePlaybackRepeatMode<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent, _with: (param0: (Intents.INPlaybackRepeatModeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePlaybackRepeatMode<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent): Intents.INPlaybackRepeatModeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveResumePlayback<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveResumePlayback<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePlaybackQueueLocation<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent, _with: (param0: (Intents.INPlaybackQueueLocationResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePlaybackQueueLocation<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent): Intents.INPlaybackQueueLocationResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePlaybackSpeed<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent, _with: (param0: (Intents.INPlayMediaPlaybackSpeedResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePlaybackSpeed<INPlayMediaIntentHandling>(_for: Intents.INPlayMediaIntent): Intents.INPlayMediaPlaybackSpeedResolutionResult;
}