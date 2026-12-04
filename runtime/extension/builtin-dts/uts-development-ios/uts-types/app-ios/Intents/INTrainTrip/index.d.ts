import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INTrainTrip extends ObjectiveC.NSObject{
    /**
     * @paramLabel provider
     * @paramLabel trainName
     * @paramLabel trainNumber
     * @paramLabel tripDuration
     * @paramLabel departureStationLocation
     * @paramLabel departurePlatform
     * @paramLabel arrivalStationLocation
     * @paramLabel arrivalPlatform
     */
    constructor(provider: Swift.String, trainName: Swift.String, trainNumber: Swift.String, tripDuration: Intents.INDateComponentsRange, departureStationLocation: CoreLocation.CLPlacemark, departurePlatform: Swift.String, arrivalStationLocation: CoreLocation.CLPlacemark, arrivalPlatform: Swift.String);
    provider: Swift.String
    trainName: Swift.String
    trainNumber: Swift.String
    tripDuration: Intents.INDateComponentsRange
    departureStationLocation: CoreLocation.CLPlacemark
    departurePlatform: Swift.String
    arrivalStationLocation: CoreLocation.CLPlacemark
    arrivalPlatform: Swift.String
}