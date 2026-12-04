import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSendRideFeedbackIntent extends Intents.INIntent{
    /**
     * @paramLabel rideIdentifier
     */
    constructor(rideIdentifier: Swift.String);
    rideIdentifier: Swift.String
    rating: Foundation.NSNumber
    tip: Intents.INCurrencyAmount
}