import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';
import * as CoreLocation from 'CoreLocation';

export class INRequestRideIntent extends Intents.INIntent{
    pickupLocation: CoreLocation.CLPlacemark
    dropOffLocation: CoreLocation.CLPlacemark
    rideOptionName: Intents.INSpeakableString
    paymentMethod: Intents.INPaymentMethod
    scheduledPickupTime: Intents.INDateComponentsRange
    constructor();
    /**
     * @paramLabel pickupLocation
     * @paramLabel dropOffLocation
     * @paramLabel rideOptionName
     * @paramLabel partySize
     * @paramLabel paymentMethod
     * @paramLabel scheduledPickupTime
     */
    constructor(pickupLocation: CoreLocation.CLPlacemark, dropOffLocation: CoreLocation.CLPlacemark, rideOptionName: Intents.INSpeakableString, partySize: Swift.Int, paymentMethod: Intents.INPaymentMethod, scheduledPickupTime: Intents.INDateComponentsRange);
    partySize: Swift.Int
}