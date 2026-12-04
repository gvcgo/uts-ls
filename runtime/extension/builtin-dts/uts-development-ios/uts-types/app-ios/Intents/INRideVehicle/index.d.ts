import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';

export class INRideVehicle extends ObjectiveC.NSObject{
    location: CoreLocation.CLLocation
    registrationPlate: Swift.String
    manufacturer: Swift.String
    model: Swift.String
    mapAnnotationImage: Intents.INImage
    constructor();
}