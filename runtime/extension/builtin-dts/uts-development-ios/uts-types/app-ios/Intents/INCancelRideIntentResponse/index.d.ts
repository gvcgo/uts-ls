import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INCancelRideIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INCancelRideIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INCancelRideIntentResponseCode
    cancellationFee: Intents.INCurrencyAmount
    cancellationFeeThreshold: Foundation.DateComponents
}