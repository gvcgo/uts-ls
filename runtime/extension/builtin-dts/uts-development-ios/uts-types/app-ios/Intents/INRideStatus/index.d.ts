import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INRideStatus extends ObjectiveC.NSObject{
    rideIdentifier: Swift.String
    phase: Intents.INRidePhase
    completionStatus: Intents.INRideCompletionStatus
    vehicle: Intents.INRideVehicle
    driver: Intents.INRideDriver
    estimatedPickupDate: Foundation.Date
    estimatedDropOffDate: Foundation.Date
    estimatedPickupEndDate: Foundation.Date
    scheduledPickupTime: Intents.INDateComponentsRange
    pickupLocation: CoreLocation.CLPlacemark
    waypoints: CoreLocation.CLPlacemark[]
    dropOffLocation: CoreLocation.CLPlacemark
    rideOption: Intents.INRideOption
    userActivityForCancelingInApplication: Foundation.NSUserActivity
    additionalActionActivities: Foundation.NSUserActivity[]
    constructor();
}