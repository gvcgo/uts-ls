import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';
import * as CoreLocation from 'CoreLocation';

export class INLodgingReservation extends Intents.INReservation{
    lodgingBusinessLocation: CoreLocation.CLPlacemark
    reservationDuration: Intents.INDateComponentsRange
    /**
     * @paramLabel itemReference
     * @paramLabel reservationNumber
     * @paramLabel bookingTime
     * @paramLabel reservationStatus
     * @paramLabel reservationHolderName
     * @paramLabel actions
     * @paramLabel lodgingBusinessLocation
     * @paramLabel reservationDuration
     * @paramLabel numberOfAdults
     * @paramLabel numberOfChildren
     */
    constructor(itemReference: Intents.INSpeakableString, reservationNumber: Swift.String, bookingTime: Foundation.Date, reservationStatus: Intents.INReservationStatus, reservationHolderName: Swift.String, actions: Intents.INReservationAction[], lodgingBusinessLocation: CoreLocation.CLPlacemark, reservationDuration: Intents.INDateComponentsRange, numberOfAdults: Swift.Int, numberOfChildren: Swift.Int);
    /**
     * @paramLabel itemReference
     * @paramLabel reservationNumber
     * @paramLabel bookingTime
     * @paramLabel reservationStatus
     * @paramLabel reservationHolderName
     * @paramLabel actions
     * @paramLabel url
     * @paramLabel lodgingBusinessLocation
     * @paramLabel reservationDuration
     * @paramLabel numberOfAdults
     * @paramLabel numberOfChildren
     */
    constructor(itemReference: Intents.INSpeakableString, reservationNumber: Swift.String, bookingTime: Foundation.Date, reservationStatus: Intents.INReservationStatus, reservationHolderName: Swift.String, actions: Intents.INReservationAction[], url: Foundation.URL, lodgingBusinessLocation: CoreLocation.CLPlacemark, reservationDuration: Intents.INDateComponentsRange, numberOfAdults: Swift.Int, numberOfChildren: Swift.Int);
    numberOfAdults: Swift.Int
    numberOfChildren: Swift.Int
}