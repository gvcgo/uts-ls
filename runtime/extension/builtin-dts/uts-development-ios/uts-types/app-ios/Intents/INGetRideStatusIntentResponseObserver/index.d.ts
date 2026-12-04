import * as Intents from 'Intents';

export interface INGetRideStatusIntentResponseObserver<INGetRideStatusIntentResponseObserver> extends NSObjectProtocol{
    /**
     * @paramLabel getRideStatus
     */
    didUpdate<INGetRideStatusIntentResponseObserver>(getRideStatus: Intents.INGetRideStatusIntentResponse): void;
}