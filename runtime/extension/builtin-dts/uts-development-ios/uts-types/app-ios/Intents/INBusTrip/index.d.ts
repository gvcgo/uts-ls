import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INBusTrip extends ObjectiveC.NSObject{
    /**
     * @paramLabel provider
     * @paramLabel busName
     * @paramLabel busNumber
     * @paramLabel tripDuration
     * @paramLabel departureBusStopLocation
     * @paramLabel departurePlatform
     * @paramLabel arrivalBusStopLocation
     * @paramLabel arrivalPlatform
     */
    constructor(provider: Swift.String, busName: Swift.String, busNumber: Swift.String, tripDuration: Intents.INDateComponentsRange, departureBusStopLocation: CoreLocation.CLPlacemark, departurePlatform: Swift.String, arrivalBusStopLocation: CoreLocation.CLPlacemark, arrivalPlatform: Swift.String);
    provider: Swift.String
    busName: Swift.String
    busNumber: Swift.String
    tripDuration: Intents.INDateComponentsRange
    departureBusStopLocation: CoreLocation.CLPlacemark
    departurePlatform: Swift.String
    arrivalBusStopLocation: CoreLocation.CLPlacemark
    arrivalPlatform: Swift.String
}