import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INRequestRideIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INRequestRideIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INRequestRideIntentResponseCode
    rideStatus: Intents.INRideStatus
}