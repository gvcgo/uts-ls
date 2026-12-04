import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INBoatTrip extends ObjectiveC.NSObject{
    /**
     * @paramLabel provider
     * @paramLabel boatName
     * @paramLabel boatNumber
     * @paramLabel tripDuration
     * @paramLabel departureBoatTerminalLocation
     * @paramLabel arrivalBoatTerminalLocation
     */
    constructor(provider: Swift.String, boatName: Swift.String, boatNumber: Swift.String, tripDuration: Intents.INDateComponentsRange, departureBoatTerminalLocation: CoreLocation.CLPlacemark, arrivalBoatTerminalLocation: CoreLocation.CLPlacemark);
    provider: Swift.String
    boatName: Swift.String
    boatNumber: Swift.String
    tripDuration: Intents.INDateComponentsRange
    departureBoatTerminalLocation: CoreLocation.CLPlacemark
    arrivalBoatTerminalLocation: CoreLocation.CLPlacemark
}