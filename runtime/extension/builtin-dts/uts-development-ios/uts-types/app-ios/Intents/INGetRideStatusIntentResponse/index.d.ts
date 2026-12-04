import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INGetRideStatusIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INGetRideStatusIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INGetRideStatusIntentResponseCode
    rideStatus: Intents.INRideStatus
}