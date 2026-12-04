import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INListRideOptionsIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INListRideOptionsIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INListRideOptionsIntentResponseCode
    rideOptions: Intents.INRideOption[]
    paymentMethods: Intents.INPaymentMethod[]
    expirationDate: Foundation.Date
}