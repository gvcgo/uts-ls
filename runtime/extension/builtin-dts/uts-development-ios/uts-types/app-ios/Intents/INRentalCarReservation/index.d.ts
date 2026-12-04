import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INRentalCarReservation extends Intents.INReservation{
    /**
     * @paramLabel itemReference
     * @paramLabel reservationNumber
     * @paramLabel bookingTime
     * @paramLabel reservationStatus
     * @paramLabel reservationHolderName
     * @paramLabel actions
     * @paramLabel url
     * @paramLabel rentalCar
     * @paramLabel rentalDuration
     * @paramLabel pickupLocation
     * @paramLabel dropOffLocation
     */
    constructor(itemReference: Intents.INSpeakableString, reservationNumber: Swift.String, bookingTime: Foundation.Date, reservationStatus: Intents.INReservationStatus, reservationHolderName: Swift.String, actions: Intents.INReservationAction[], url: Foundation.URL, rentalCar: Intents.INRentalCar, rentalDuration: Intents.INDateComponentsRange, pickupLocation: CoreLocation.CLPlacemark, dropOffLocation: CoreLocation.CLPlacemark);
    /**
     * @paramLabel itemReference
     * @paramLabel reservationNumber
     * @paramLabel bookingTime
     * @paramLabel reservationStatus
     * @paramLabel reservationHolderName
     * @paramLabel actions
     * @paramLabel rentalCar
     * @paramLabel rentalDuration
     * @paramLabel pickupLocation
     * @paramLabel dropOffLocation
     */
    constructor(itemReference: Intents.INSpeakableString, reservationNumber: Swift.String, bookingTime: Foundation.Date, reservationStatus: Intents.INReservationStatus, reservationHolderName: Swift.String, actions: Intents.INReservationAction[], rentalCar: Intents.INRentalCar, rentalDuration: Intents.INDateComponentsRange, pickupLocation: CoreLocation.CLPlacemark, dropOffLocation: CoreLocation.CLPlacemark);
    rentalCar: Intents.INRentalCar
    rentalDuration: Intents.INDateComponentsRange
    pickupLocation: CoreLocation.CLPlacemark
    dropOffLocation: CoreLocation.CLPlacemark
}