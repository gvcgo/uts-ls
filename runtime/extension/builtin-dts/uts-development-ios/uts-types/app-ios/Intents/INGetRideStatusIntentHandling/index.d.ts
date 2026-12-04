import * as Intents from 'Intents';

export interface INGetRideStatusIntentHandling<INGetRideStatusIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INGetRideStatusIntentHandling>(intent: Intents.INGetRideStatusIntent, completion: (param0: (Intents.INGetRideStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INGetRideStatusIntentHandling>(intent: Intents.INGetRideStatusIntent): Intents.INGetRideStatusIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel to
     */
    startSendingUpdates<INGetRideStatusIntentHandling>(_for: Intents.INGetRideStatusIntent, to: Intents.INGetRideStatusIntentResponseObserver): void;
    /**
     * @paramLabel for
     */
    stopSendingUpdates<INGetRideStatusIntentHandling>(_for: Intents.INGetRideStatusIntent): void;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INGetRideStatusIntentHandling>(intent: Intents.INGetRideStatusIntent, completion: (param0: (Intents.INGetRideStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INGetRideStatusIntentHandling>(intent: Intents.INGetRideStatusIntent): Intents.INGetRideStatusIntentResponse;
}