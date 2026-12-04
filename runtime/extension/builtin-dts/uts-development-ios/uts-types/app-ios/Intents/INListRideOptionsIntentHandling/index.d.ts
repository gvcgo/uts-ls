import * as Intents from 'Intents';

export interface INListRideOptionsIntentHandling<INListRideOptionsIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INListRideOptionsIntentHandling>(intent: Intents.INListRideOptionsIntent, completion: (param0: (Intents.INListRideOptionsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INListRideOptionsIntentHandling>(intent: Intents.INListRideOptionsIntent): Intents.INListRideOptionsIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INListRideOptionsIntentHandling>(intent: Intents.INListRideOptionsIntent, completion: (param0: (Intents.INListRideOptionsIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INListRideOptionsIntentHandling>(intent: Intents.INListRideOptionsIntent): Intents.INListRideOptionsIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolvePickupLocation<INListRideOptionsIntentHandling>(_for: Intents.INListRideOptionsIntent, _with: (param0: (Intents.INPlacemarkResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePickupLocation<INListRideOptionsIntentHandling>(_for: Intents.INListRideOptionsIntent): Intents.INPlacemarkResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveDropOffLocation<INListRideOptionsIntentHandling>(_for: Intents.INListRideOptionsIntent, _with: (param0: (Intents.INPlacemarkResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveDropOffLocation<INListRideOptionsIntentHandling>(_for: Intents.INListRideOptionsIntent): Intents.INPlacemarkResolutionResult;
}