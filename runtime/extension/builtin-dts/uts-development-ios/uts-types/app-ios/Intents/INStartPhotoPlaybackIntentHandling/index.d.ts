import * as Intents from 'Intents';

export interface INStartPhotoPlaybackIntentHandling<INStartPhotoPlaybackIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INStartPhotoPlaybackIntentHandling>(intent: Intents.INStartPhotoPlaybackIntent, completion: (param0: (Intents.INStartPhotoPlaybackIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INStartPhotoPlaybackIntentHandling>(intent: Intents.INStartPhotoPlaybackIntent): Intents.INStartPhotoPlaybackIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INStartPhotoPlaybackIntentHandling>(intent: Intents.INStartPhotoPlaybackIntent, completion: (param0: (Intents.INStartPhotoPlaybackIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INStartPhotoPlaybackIntentHandling>(intent: Intents.INStartPhotoPlaybackIntent): Intents.INStartPhotoPlaybackIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDateCreated<INStartPhotoPlaybackIntentHandling>(_for: Intents.INStartPhotoPlaybackIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDateCreated<INStartPhotoPlaybackIntentHandling>(_for: Intents.INStartPhotoPlaybackIntent): Intents.INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveLocationCreated<INStartPhotoPlaybackIntentHandling>(_for: Intents.INStartPhotoPlaybackIntent, _with: (param0: (Intents.INPlacemarkResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveLocationCreated<INStartPhotoPlaybackIntentHandling>(_for: Intents.INStartPhotoPlaybackIntent): Intents.INPlacemarkResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveAlbumName<INStartPhotoPlaybackIntentHandling>(_for: Intents.INStartPhotoPlaybackIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveAlbumName<INStartPhotoPlaybackIntentHandling>(_for: Intents.INStartPhotoPlaybackIntent): Intents.INStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePeopleInPhoto<INStartPhotoPlaybackIntentHandling>(_for: Intents.INStartPhotoPlaybackIntent, _with: (param0: (Intents.INPersonResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePeopleInPhoto<INStartPhotoPlaybackIntentHandling>(_for: Intents.INStartPhotoPlaybackIntent): Intents.INPersonResolutionResult[];
}