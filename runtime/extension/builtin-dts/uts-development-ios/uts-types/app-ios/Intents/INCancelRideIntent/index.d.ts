import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INCancelRideIntent extends Intents.INIntent{
    /**
     * @paramLabel rideIdentifier
     */
    constructor(rideIdentifier: Swift.String);
    rideIdentifier: Swift.String
}