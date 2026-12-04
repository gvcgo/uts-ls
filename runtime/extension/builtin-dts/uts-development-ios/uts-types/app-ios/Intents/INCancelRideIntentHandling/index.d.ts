import * as Intents from 'Intents';

export interface INCancelRideIntentHandling<INCancelRideIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel cancelRide
     * @paramLabel completion
     */
    handle<INCancelRideIntentHandling>(cancelRide: Intents.INCancelRideIntent, completion: (param0: (Intents.INCancelRideIntentResponse))=> void): void;
    /**
     * @paramLabel cancelRide
     */
    handle<INCancelRideIntentHandling>(cancelRide: Intents.INCancelRideIntent): Intents.INCancelRideIntentResponse;
    /**
     * @paramLabel cancelRide
     * @paramLabel completion
     */
    confirm<INCancelRideIntentHandling>(cancelRide: Intents.INCancelRideIntent, completion: (param0: (Intents.INCancelRideIntentResponse))=> void): void;
    /**
     * @paramLabel cancelRide
     */
    confirm<INCancelRideIntentHandling>(cancelRide: Intents.INCancelRideIntent): Intents.INCancelRideIntentResponse;
}