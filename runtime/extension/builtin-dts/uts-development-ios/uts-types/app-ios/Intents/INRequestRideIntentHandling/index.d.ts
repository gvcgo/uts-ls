import * as Intents from 'Intents';

export interface INRequestRideIntentHandling<INRequestRideIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INRequestRideIntentHandling>(intent: Intents.INRequestRideIntent, completion: (param0: (Intents.INRequestRideIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INRequestRideIntentHandling>(intent: Intents.INRequestRideIntent): Intents.INRequestRideIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INRequestRideIntentHandling>(intent: Intents.INRequestRideIntent, completion: (param0: (Intents.INRequestRideIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INRequestRideIntentHandling>(intent: Intents.INRequestRideIntent): Intents.INRequestRideIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePickupLocation<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent, _with: (param0: (Intents.INPlacemarkResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePickupLocation<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent): Intents.INPlacemarkResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDropOffLocation<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent, _with: (param0: (Intents.INPlacemarkResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDropOffLocation<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent): Intents.INPlacemarkResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveRideOptionName<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRideOptionName<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent): Intents.INSpeakableStringResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePartySize<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent, _with: (param0: (Intents.INIntegerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePartySize<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent): Intents.INIntegerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveScheduledPickupTime<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent, _with: (param0: (Intents.INDateComponentsRangeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveScheduledPickupTime<INRequestRideIntentHandling>(_for: Intents.INRequestRideIntent): Intents.INDateComponentsRangeResolutionResult;
}