import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Intents from 'Intents';

export class INRestaurantReservation extends Intents.INReservation{
    reservationDuration: Intents.INDateComponentsRange
    restaurantLocation: CoreLocation.CLPlacemark
    /**
     * @paramLabel itemReference
     * @paramLabel reservationNumber
     * @paramLabel bookingTime
     * @paramLabel reservationStatus
     * @paramLabel reservationHolderName
     * @paramLabel actions
     * @paramLabel reservationDuration
     * @paramLabel partySize
     * @paramLabel restaurantLocation
     */
    constructor(itemReference: Intents.INSpeakableString, reservationNumber: Swift.String, bookingTime: Foundation.Date, reservationStatus: Intents.INReservationStatus, reservationHolderName: Swift.String, actions: Intents.INReservationAction[], reservationDuration: Intents.INDateComponentsRange, partySize: Swift.Int, restaurantLocation: CoreLocation.CLPlacemark);
    /**
     * @paramLabel itemReference
     * @paramLabel reservationNumber
     * @paramLabel bookingTime
     * @paramLabel reservationStatus
     * @paramLabel reservationHolderName
     * @paramLabel actions
     * @paramLabel url
     * @paramLabel reservationDuration
     * @paramLabel partySize
     * @paramLabel restaurantLocation
     */
    constructor(itemReference: Intents.INSpeakableString, reservationNumber: Swift.String, bookingTime: Foundation.Date, reservationStatus: Intents.INReservationStatus, reservationHolderName: Swift.String, actions: Intents.INReservationAction[], url: Foundation.URL, reservationDuration: Intents.INDateComponentsRange, partySize: Swift.Int, restaurantLocation: CoreLocation.CLPlacemark);
    partySize: Swift.Int
}