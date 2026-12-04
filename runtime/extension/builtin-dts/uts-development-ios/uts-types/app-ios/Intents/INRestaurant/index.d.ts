import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Intents from 'Intents';

export class INRestaurant extends ObjectiveC.NSObject{
    /**
     * @paramLabel location
     * @paramLabel name
     * @paramLabel vendorIdentifier
     * @paramLabel restaurantIdentifier
     */
    constructor(location: CoreLocation.CLLocation, name: Swift.String, vendorIdentifier: Swift.String, restaurantIdentifier: Swift.String);
    location: CoreLocation.CLLocation
    name: Swift.String
    vendorIdentifier: Swift.String
    restaurantIdentifier: Swift.String
    constructor();
}