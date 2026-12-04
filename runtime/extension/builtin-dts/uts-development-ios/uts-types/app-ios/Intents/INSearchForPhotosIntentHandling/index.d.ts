import * as Intents from 'Intents';

export interface INSearchForPhotosIntentHandling<INSearchForPhotosIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSearchForPhotosIntentHandling>(intent: Intents.INSearchForPhotosIntent, completion: (param0: (Intents.INSearchForPhotosIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSearchForPhotosIntentHandling>(intent: Intents.INSearchForPhotosIntent): Intents.INSearchForPhotosIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSearchForPhotosIntentHandling>(intent: Intents.INSearchForPhotosIntent, completion: (param0: (Intents.INSearchForPhotosIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSearchForPhotosIntentHandling>(intent: Intents.INSearchForPhotosIntent): Intents.INSearchForPhotosIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDateCreated<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDateCreated<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent): Intents.INDateComponentsRangeResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveLocationCreated<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent, _with: (param0: (Intents.INPlacemarkResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveLocationCreated<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent): Intents.INPlacemarkResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveAlbumName<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent, _with: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveAlbumName<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent): Intents.INStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveSearchTerms<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent, _with: (param0: (Intents.INStringResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveSearchTerms<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent): Intents.INStringResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePeopleInPhoto<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent, _with: (param0: (Intents.INPersonResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePeopleInPhoto<INSearchForPhotosIntentHandling>(_for: Intents.INSearchForPhotosIntent): Intents.INPersonResolutionResult[];
}